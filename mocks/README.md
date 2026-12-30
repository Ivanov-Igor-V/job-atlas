# Job Atlas Mock API

Запуск из корня проекта в PowerShell без установки зависимостей

```powershell
.\.venv\Scripts\python.exe mocks\server.py
```

Оставь терминал открытым. Для остановки нажми Ctrl+C.
Сервер слушает только 127.0.0.1:8001 и разрешает простые GET-запросы с другого порта.
Данные вымышленные, внешние ссылки ведут на демонстрационные домены.
Даты рассчитываются при старте. Сервер не читает БД и не обращается к внешним API.

## Запросы

| GET | Ответ из [api.ts](api.ts) |
| --- | --- |
| [/api/jobs/](http://127.0.0.1:8001/api/jobs/) | JobPage, 12 вакансий по 5 на странице |
| [/api/jobs/1/](http://127.0.0.1:8001/api/jobs/1/) | Job, описание в виде обычного текста |
| [/api/filters/](http://127.0.0.1:8001/api/filters/) | JobFilters, варианты для полей фильтра |

Поиск `q` ищет подстроку в названии вакансии или компании.
Фильтры `company`, `category`, `location`, `job_type` и `source` требуют
полного совпадения. Регистр и пробелы по краям игнорируются. Условия объединяются через AND.
Используй URLSearchParams для значений с пробелами, & или +.

Параметр `ordering` принимает `-publication_date` (по умолчанию),
`publication_date`, `title` или `-title`. Нумерация `page` начинается с 1,
`page_size` от 1 до 100. Ссылки next и previous содержат путь с параметрами.
Для перехода используй `new URL(page.next, origin)`, если page.next не null.

```ts
const origin = "http://127.0.0.1:8001";
const params = new URLSearchParams({ q: "Python", company: "Python & Co" });
const response = await fetch(new URL(`/api/jobs/?${params}`, origin));
const data = await response.json();
if (!response.ok) throw new Error(data.detail);
console.log(data.results);
```

## Состояния интерфейса

- [Три совпадения на двух страницах](http://127.0.0.1:8001/api/jobs/?q=Python&company=Python%20%26%20Co&page_size=2)
- [Пустая выдача](http://127.0.0.1:8001/api/jobs/?q=zzz)
- [Загрузка в течение двух секунд](http://127.0.0.1:8001/api/jobs/?delay_ms=2000), максимум 5000 мс
- [Ошибка 503](http://127.0.0.1:8001/api/jobs/?error=1)
- [Ошибка 404](http://127.0.0.1:8001/api/jobs/999/) для отсутствующей вакансии или страницы
- [Ошибка 400](http://127.0.0.1:8001/api/jobs/?page_size=0) для неверных параметров пагинации или сортировки

Для ошибок сервер возвращает ApiError. Отсутствующая зарплата представлена значением null.
