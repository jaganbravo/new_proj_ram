import { Grade } from './grade.model';

export interface JobTitle {
  job_title_id: number;
  job_title: string;
  job_code: string;
  grade_id: number;
  min_salary?: number;
  mid_salary?: number;
  max_salary?: number;
  lti?: number;
  sti?: number;
}

export interface JobTitleForm {
  job_title: string;
  job_code: string;
  grade_id: number;
}
