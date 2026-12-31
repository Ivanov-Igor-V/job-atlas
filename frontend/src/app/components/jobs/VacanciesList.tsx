import { JobPage } from "@/types/api";
import JobCard from "./JobCard";

export default async function VacanciesList() {
  const res = await fetch(`${process.env.API_URL}/api/jobs/`);
  if (!res.ok) throw new Error("Ошибка загрузки");
  const vacancies: JobPage = await res.json();

  if (vacancies.results.length === 0) return <p>Вакансии не найдены</p>;

  return (
    <>
      <ul>
        {vacancies.results.map((job) => (
          <li className="mb-2" key={job.id}><JobCard job={job} /></li>
        ))}
      </ul>
    </>
  );
}
