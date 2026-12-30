export interface Job {
  id: number;
  title: string;
  company_name: string;
  category: string;
  candidate_location: string;
  job_type: string;
  salary: string | null;
  description: string;
  original_url: string;
  publication_date: string;
  source: {
    name: string;
    website: string;
    last_successful_import: string;
  };
}

export interface JobPage {
  count: number;
  next: string | null;
  previous: string | null;
  results: Job[];
}

export type JobFilters = Record<
  "company" | "category" | "location" | "job_type" | "source",
  string[]
>;

export interface ApiError {
  detail: string;
}
