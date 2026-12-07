# Starter verification

The starter was verified using GitHub Actions from a fresh checkout of commit
`a9b1dd8` on the `main` branch.

The workflow checked the ignore rules, installed the dependencies, copied
`.env.example` to `.env`, started the server, and requested `/health`.
No MySQL server was configured or running.

The health request returned:

HTTP/1.1 200 OK
X-Powered-By: Express

{"status":"ok"}

Successful workflow run:
https://github.com/talmaa402-sketch/NestJS-API-Starter-Project1/actions/runs/47852142855

The workflow also runs on new pushes, so its latest run can be used to
verify the latest commit.
