# Deploy the Job Atlas mock API

Push the repository with [render.yaml](../render.yaml) to GitHub. In Render,
create a Blueprint from that repository and review the proposed free web service
before applying it. Only the mock API is configured for deployment.
Gunicorn runs from `mocks/` and reads the port assigned by Render.

Copy the public HTTPS origin shown in Render into a Postman environment variable
named `baseUrl` without a trailing slash. Send a GET request to
`{{baseUrl}}/api/jobs/?q=Python`. See the [mock contract](../mocks/README.md)
for filters and error simulations. Use only fictional data in this public service.

For the future Vite client, use the same origin as `VITE_API_URL`.
The Django application and its SQLite database are outside this service.
