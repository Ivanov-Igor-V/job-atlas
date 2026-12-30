import { Suspense } from "react";
import VacanciesList from "./components/jobs/VacanciesList";

export default function VacanciesPage() {
  return (
    <div>
      <h1>Вакансии</h1>
      <Suspense fallback={<p>Загрузка списка...</p>}>
        <VacanciesList />
      </Suspense>
    </div>
  );
}
