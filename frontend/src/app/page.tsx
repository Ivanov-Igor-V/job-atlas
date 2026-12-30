import { Suspense } from "react";
import VacanciesList from "./components/jobs/VacanciesList";

export default function VacanciesPage() {
  return (
    <>
      <h1 className="text-[2.5rem] mb-3 text-center font-bold">Find your next job</h1>
      <Suspense fallback={<p>Загрузка списка...</p>}>
        <VacanciesList />
      </Suspense>
    </>
  );
}
