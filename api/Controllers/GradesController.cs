using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using JobTitlesApi.Data;
using JobTitlesApi.Models;

namespace JobTitlesApi.Controllers;

[ApiController]
[Route("api/grades")]
public class GradesController : ControllerBase
{
    private readonly AppDbContext _db;

    public GradesController(AppDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<object>>> GetAll()
    {
        var grades = await _db.Grades
            .Select(g => new { g.GradeId, g.MinSalary, g.MidSalary, g.MaxSalary, g.Lti, g.Sti })
            .OrderBy(g => g.GradeId)
            .ToListAsync();
        return Ok(grades);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<Grade>> GetById(int id)
    {
        var grade = await _db.Grades.FindAsync(id);
        if (grade == null) return NotFound();
        return Ok(grade);
    }

    [HttpPost]
    public async Task<ActionResult<Grade>> Create([FromBody] GradeInput input)
    {
        var grade = new Grade
        {
            MinSalary = input.MinSalary,
            MidSalary = input.MidSalary,
            MaxSalary = input.MaxSalary,
            Lti = input.Lti,
            Sti = input.Sti
        };
        _db.Grades.Add(grade);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = grade.GradeId }, grade);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, [FromBody] GradeInput input)
    {
        var grade = await _db.Grades.FindAsync(id);
        if (grade == null) return NotFound();
        grade.MinSalary = input.MinSalary;
        grade.MidSalary = input.MidSalary;
        grade.MaxSalary = input.MaxSalary;
        grade.Lti = input.Lti;
        grade.Sti = input.Sti;
        await _db.SaveChangesAsync();
        return Ok(new { message = "Grade updated" });
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var grade = await _db.Grades.FindAsync(id);
        if (grade == null) return NotFound();
        if (await _db.JobTitles.AnyAsync(j => j.GradeId == id))
            return BadRequest(new { error = "Cannot delete grade: job titles are using it" });
        _db.Grades.Remove(grade);
        await _db.SaveChangesAsync();
        return Ok(new { message = "Grade deleted" });
    }
}

public record GradeInput(decimal MinSalary, decimal MidSalary, decimal MaxSalary, decimal Lti, decimal Sti);
