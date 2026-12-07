# VistaTry Commerce API

A minimal backend written in JavaScript using NestJS with the Express adapter.
The health endpoint works without a MySQL connection.

## Requirements

- Node.js 20 or newer
- npm

## Install and configure

From the project folder, install the dependencies:

```sh
npm install
```

Create your local settings file:

```sh
cp .env.example .env
```

The default server port is `3000`. The MySQL settings in `.env.example`
are placeholders for future use. This starter does not connect to MySQL.

Keep real credentials in your local `.env` file. Do not commit that file.

## Start the application

```sh
npm start
```

## Check the health endpoint

With the server running, open a second terminal and run:

```sh
curl -i http://localhost:3000/health
```

The response should include:

```text
HTTP/1.1 200 OK

{"status":"ok"}
```

This checks that the server is responding. MySQL does not need to be
configured or running for this check.

## Project setup

This starter was set up manually in plain JavaScript using the NestJS core,
common and Express adapter packages. NestJS decorators are applied
programmatically; a TypeScript compiler is not required.


## Recorded clean-checkout result

GitHub Actions passed the clean checkout and ignore checks, ran
`npm install` and `cp .env.example .env`, then started the application
with `npm start`. MySQL was neither configured nor started. The log
excerpt below records the observed output from those steps.

```text
Run npm install
added 118 packages, and audited 119 packages in 4s

> node src/main.js
[RouterExplorer] Mapped {/health, GET} route
[NestApplication] Nest application successfully started
Server is running on http://localhost:3000

HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8

{"status":"ok"}
```

[Source log for the excerpt](https://github.com/talmaa402-sketch/NestJS-API-Starter-Project1/actions/runs/47894782149/job/146894277912#step:7:1).
The excerpt applies to the starter files identified by the Git fingerprint
`bc69fb9067253819528177d7cc3b6d24d65a8d00`. This fingerprint covers the
application, dependencies manifest, example settings, ignore rules, and
workflow. Compare it from any checkout with:

```sh
git ls-tree -r HEAD -- .env.example .gitignore .github/workflows/verify-starter.yml package.json src | git hash-object --stdin
```

For the exact commit under review, open its successful entry in
[Verify NestJS starter on main](https://github.com/talmaa402-sketch/NestJS-API-Starter-Project1/actions/workflows/verify-starter.yml?query=branch%3Amain).
The summary identifies the full tested commit and records the actual health result.
