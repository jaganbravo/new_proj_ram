namespace JobTitlesApi.Models;

public class Grade
{
    public int GradeId { get; set; }
    public decimal MinSalary { get; set; }
    public decimal MidSalary { get; set; }
    public decimal MaxSalary { get; set; }
    public decimal Lti { get; set; }
    public decimal Sti { get; set; }

    public ICollection<JobTitle> JobTitles { get; set; } = new List<JobTitle>();
}
