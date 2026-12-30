"use client";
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
      <button type="button" onClick={retry}>Повторить</button>
    </div>
  );
}
