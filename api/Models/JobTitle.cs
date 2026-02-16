namespace JobTitlesApi.Models;

public class JobTitle
{
    public int JobTitleId { get; set; }
    public string JobTitleName { get; set; } = string.Empty;
    public string JobCode { get; set; } = string.Empty;
    public int GradeId { get; set; }

    public Grade Grade { get; set; } = null!;
}
