"""Local, read-only Job Atlas API for frontend development."""

import json
import time
from datetime import datetime, timedelta, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qsl, urlencode, urlsplit

START = datetime.now(timezone.utc).replace(microsecond=0)
SOURCES = [
    {"name": name, "website": f"https://{name.lower()}.example.com",
     "last_successful_import": (START - timedelta(hours=hours)).isoformat()}
    for name, hours in [("Remotive", 1), ("Atlas", 48)]
]

# Title, company, category, candidate location, employment, raw salary, description.
ROWS = [
    ("Python Backend Engineer", "Python & Co", "Backend", "Europe", "Full-time",
     "€55,000–75,000/year", "Build Django APIs for a travel search engine. Own query performance and PostgreSQL migrations."),
    ("React Developer", "Northwind", "Frontend", "Worldwide", "Contract",
     "$45–65/hour", "Design accessible search forms and reusable components in React and TypeScript."),
    ("Product Designer", "Forma", "Design", "United States", "Full-time",
     None, "Turn customer interviews into prototypes and improve onboarding for small teams."),
    ("Python Data Engineer", "ACME", "Data", "Georgia", "Full-time",
     "₾7,000/month", "Build batch pipelines in Python and SQL. Work with analysts to monitor data quality."),
    ("Junior Frontend Developer", "ACME Labs", "Frontend", "Europe", "Full-time",
     None, "Pair with a mentor to build responsive dashboards and write component tests."),
    ("Django Developer", "Python & Co", "Backend", "Worldwide", "Part-time",
     "$35/hour", "Maintain a Django marketplace and improve the reliability of background jobs."),
    ("QA Automation Engineer", "Northwind", "QA", "Europe", "Contract",
     None, "Write Playwright scenarios for booking flows and investigate failures in CI."),
    ("Senior React & TypeScript Engineer", "Forma", "Frontend", "Canada", "Full-time",
     "CAD 125,000–155,000/year", "Lead a design system migration across three products.\n\nWork closely with designers on keyboard navigation and screen reader support."),
    ("C++ Developer", "ACME", "Backend", "United States", "Full-time",
     "$140,000/year", "Develop low-latency services for processing real-time events."),
    ("Data Analyst", "Orbit", "Data", "Worldwide", "Part-time",
     None, "Define product metrics and explain retention trends to the product team."),
    ("Python Developer", "Python & Co", "Backend", "Georgia", "Contract",
     "€300/day", "Integrate third-party APIs and improve deduplication of imported records."),
    ("UX Researcher", "Orbit", "Design", "Europe", "Contract",
     None, "Run usability studies for a multilingual job search experience."),
]


def make_job(pk, row):
    title, company, category, location, kind, salary, description = row
    source = SOURCES[(pk - 1) % len(SOURCES)]
    return {
        "id": pk, "title": title, "company_name": company, "category": category,
        "candidate_location": location, "job_type": kind, "salary": salary,
        "description": description, "source": source,
        "original_url": f"{source['website']}/jobs/{pk}",
        "publication_date": (START - timedelta(hours=pk * 6)).isoformat(),
    }


JOBS = [make_job(pk, row) for pk, row in enumerate(ROWS, 1)]
FILTERS = {
    "company": "company_name", "category": "category",
    "location": "candidate_location", "job_type": "job_type",
}
ORDERINGS = {"publication_date", "-publication_date", "title", "-title"}


def job_list(params):
    page = int(params.get("page", "1"))
    size = int(params.get("page_size", "5"))
    order = params.get("ordering", "-publication_date")
    if page < 1 or not 1 <= size <= 100 or order not in ORDERINGS:
        return 400, {"detail": "Invalid page, page_size or ordering."}

    query = params.get("q", "").casefold()
    results = []
    for job in JOBS:
        if not any(query in job[key].casefold() for key in ("title", "company_name")):
            continue
        values = {key: job[field] for key, field in FILTERS.items()}
        values["source"] = job["source"]["name"]
        if all(not params.get(k) or params[k].casefold() == v.casefold()
               for k, v in values.items()):
            results.append(job)

    field = order.lstrip("-")
    results.sort(key=lambda job: (job[field].casefold(), job["id"]),
                 reverse=order.startswith("-"))
    start = (page - 1) * size
    if page > 1 and start >= len(results):
        return 404, {"detail": "Page not found."}

    def link(number):
        return "/api/jobs/?" + urlencode({**params, "page": number})

    return 200, {
        "count": len(results),
        "next": link(page + 1) if start + size < len(results) else None,
        "previous": link(page - 1) if page > 1 else None,
        "results": results[start:start + size],
    }


def route(url):
    path = url.path.rstrip("/")
    params = {k: v.strip() for k, v in parse_qsl(url.query)}
    delay = int(params.get("delay_ms", "0"))
    if not 0 <= delay <= 5000:
        return 400, {"detail": "delay_ms must be between 0 and 5000."}
    time.sleep(delay / 1000)
    if params.get("error") == "1":
        return 503, {"detail": "Mock service unavailable."}
    if path == "/api/jobs":
        return job_list(params)
    if path == "/api/filters":
        options = {k: sorted({job[field] for job in JOBS}) for k, field in FILTERS.items()}
        return 200, {**options, "source": [s["name"] for s in SOURCES]}
    for job in JOBS:
        if path == f"/api/jobs/{job['id']}":
            return 200, job
    return 404, {"detail": "Not found."}


class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        try:
            status, data = route(urlsplit(self.path))
        except ValueError:
            status, data = 400, {"detail": "Invalid request parameters."}
        body = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


if __name__ == "__main__":
    with ThreadingHTTPServer(("127.0.0.1", 8001), Handler) as server:
        print("Job Atlas mock API: http://127.0.0.1:8001/api/jobs/")
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
