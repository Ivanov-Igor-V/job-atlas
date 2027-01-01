import { Suspense } from "react";
import VacanciesList from "./components/jobs/VacanciesList";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";

export default function VacanciesPage({ searchParams }: PageProps<"/">) {
  return (
    <>
      <h1 className="text-[2.5rem] mb-3 text-center font-bold">
        Find your next job
      </h1>
      <Suspense fallback={<p>Загрузка поиска...</p>}>
        <JobSearch searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function JobSearch({
  searchParams,
}: Pick<PageProps<"/">, "searchParams">) {
  const { q } = await searchParams;
  const query = (Array.isArray(q) ? q[0] : q)?.trim() ?? "";

  const sortingOptions = [
    { label: "Newest", value: "-publication_date" },
    { label: "Oldest", value: "publication_date" },
    { label: "Title A-Z", value: "title" },
    { label: "Title Z-A", value: "-title" },
  ];

  return (
    <>
      <form method="GET" action="/" className="mb-2">
        <div className="mb-2 flex gap-2 lg:gap-6 w-full">
          <Input
            type="search"
            name="q"
            defaultValue={query}
            className="h-10 flex-1 bg-white text-slate-900 dark:bg-white"
            aria-label="Job title or company"
            placeholder="Job title or company"
          />
          <Button type="submit" size="lg">
            Search
          </Button>
        </div>
        <aside>
          <div className="flex gap-2 items-center">
            <span>Sort:</span>
            <NativeSelect
              name="ordering"
              className="bg-white"
              defaultValue="-publication_date"
            >
              {sortingOptions.map(({ label, value }) => (
                <NativeSelectOption key={value} value={value}>
                  {label}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </div>
        </aside>
      </form>
      <Suspense key={query} fallback={<p>Загрузка списка...</p>}>
        <VacanciesList query={query} />
      </Suspense>
    </>
  );
}
