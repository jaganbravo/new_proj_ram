using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using JobTitlesApi.Data;
using JobTitlesApi.Models;

namespace JobTitlesApi.Controllers;

[ApiController]
[Route("api/job-titles")]
public class JobTitlesController : ControllerBase
{
    private readonly AppDbContext _db;

    public JobTitlesController(AppDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<object>>> GetAll()
    {
        var items = await _db.JobTitles
            .Include(j => j.Grade)
            .Select(j => new
            {
                j.JobTitleId,
                JobTitle = j.JobTitleName,
                j.JobCode,
                j.GradeId,
                j.Grade.MinSalary,
                j.Grade.MidSalary,
                j.Grade.MaxSalary,
                j.Grade.Lti,
                j.Grade.Sti
            })
            .OrderBy(j => j.JobTitleId)
            .ToListAsync();
        return Ok(items);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<object>> GetById(int id)
    {
        var item = await _db.JobTitles
            .Include(j => j.Grade)
            .Where(j => j.JobTitleId == id)
            .Select(j => new
            {
                j.JobTitleId,
                JobTitle = j.JobTitleName,
                j.JobCode,
                j.GradeId,
                j.Grade.MinSalary,
                j.Grade.MidSalary,
                j.Grade.MaxSalary,
                j.Grade.Lti,
                j.Grade.Sti
            })
            .FirstOrDefaultAsync();
        if (item == null) return NotFound();
        return Ok(item);
    }

    [HttpPost]
    public async Task<ActionResult<JobTitle>> Create([FromBody] JobTitleInput input)
    {
        if (await _db.JobTitles.AnyAsync(j => j.JobCode == input.JobCode))
            return BadRequest(new { error = "Job code already exists" });
        var jobTitle = new JobTitle
        {
            JobTitleName = input.JobTitle,
            JobCode = input.JobCode,
            GradeId = input.GradeId
        };
        _db.JobTitles.Add(jobTitle);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = jobTitle.JobTitleId }, new
        {
            jobTitle.JobTitleId,
            JobTitle = jobTitle.JobTitleName,
            jobTitle.JobCode,
            jobTitle.GradeId
        });
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, [FromBody] JobTitleInput input)
    {
        var jobTitle = await _db.JobTitles.FindAsync(id);
        if (jobTitle == null) return NotFound();
        if (jobTitle.JobCode != input.JobCode && await _db.JobTitles.AnyAsync(j => j.JobCode == input.JobCode))
            return BadRequest(new { error = "Job code already exists" });
        jobTitle.JobTitleName = input.JobTitle;
        jobTitle.JobCode = input.JobCode;
        jobTitle.GradeId = input.GradeId;
        await _db.SaveChangesAsync();
        return Ok(new { message = "Job title updated" });
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var jobTitle = await _db.JobTitles.FindAsync(id);
        if (jobTitle == null) return NotFound();
        _db.JobTitles.Remove(jobTitle);
        await _db.SaveChangesAsync();
        return Ok(new { message = "Job title deleted" });
    }
}

public record JobTitleInput(string JobTitle, string JobCode, int GradeId);
