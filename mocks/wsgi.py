"""Gunicorn entry point for the mock API."""

import json
from http import HTTPStatus
from urllib.parse import SplitResult

from server import route


def application(environ, start_response):
    method = environ["REQUEST_METHOD"]
    url = SplitResult("", "", environ["PATH_INFO"], environ.get("QUERY_STRING", ""), "")
    if method not in ("GET", "HEAD"):
        status, data = 405, {"detail": "Method not allowed."}
    else:
        try:
            status, data = route(url)
        except ValueError:
            status, data = 400, {"detail": "Invalid request parameters."}
    body = json.dumps(data, ensure_ascii=False).encode("utf-8")
    headers = [
        ("Content-Type", "application/json; charset=utf-8"),
        ("Content-Length", str(len(body))),
        ("Access-Control-Allow-Origin", "*"),
        ("Cache-Control", "no-store"),
    ]
    if status == 405:
        headers.append(("Allow", "GET, HEAD"))
    start_response(f"{status} {HTTPStatus(status).phrase}", headers)
    return [] if method == "HEAD" else [body]
