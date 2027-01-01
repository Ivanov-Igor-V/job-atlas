import type { JobPage } from "@/types/api";
import JobCard from "./JobCard";

export default async function VacanciesList({ query }: { query: string }) {
  const url = new URL("/api/jobs/", process.env.API_URL);
  if (query) url.searchParams.set("q", query);

  const res = await fetch(url);
  if (!res.ok) throw new Error("Ошибка загрузки");
  const vacancies: JobPage = await res.json();
  if (vacancies.results.length === 0) return <p>Вакансии не найдены</p>;

  return (
    <>
      <ul>
        {vacancies.results.map((job) => (
          <li className="mb-2" key={job.id}>
            <JobCard job={job} />
          </li>
        ))}
      </ul>
    </>
  );
}
