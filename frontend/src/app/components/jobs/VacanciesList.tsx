import type { JobPage } from "@/types/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import JobCard from "./JobCard";

export default async function VacanciesList() {
  const res = await fetch(`${process.env.API_URL}/api/jobs/`);
  if (!res.ok) throw new Error("Ошибка загрузки");
  const vacancies: JobPage = await res.json();

  if (vacancies.results.length === 0) return <p>Вакансии не найдены</p>;

  return (
    <>
      <div className="mb-2 flex gap-2 lg:gap-6">
        <Input
          className="h-10 flex-1 bg-white text-slate-900 dark:bg-white"
          aria-label="Job title or company"
          placeholder="Job title or company"
        />
        <Button type="submit" size="lg">Search</Button>
      </div>
      <ul>
        {vacancies.results.map((job) => (
          <li className="mb-2" key={job.id}><JobCard job={job} /></li>
        ))}
      </ul>
    </>
  );
}
