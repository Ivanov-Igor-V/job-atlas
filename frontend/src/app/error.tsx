"use client";
import { Button } from "@/components/ui/button";
interface ErrorProps {
  error: unknown;
  retry: () => void;
}
export default function ErrorFallback({ error, retry }: ErrorProps) {
  return (
    <div>
      <p>
        Не удалось загрузить вакансии:{" "}
        {error instanceof Error ? error.message : "Неизвестная ошибка"}
      </p>
      <Button type="button" onClick={retry}>Повторить</Button>
    </div>
  );
}
