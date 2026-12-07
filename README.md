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
