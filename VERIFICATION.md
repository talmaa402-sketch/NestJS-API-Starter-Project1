# Starter verification

[![Verify NestJS starter](https://github.com/talmaa402-sketch/NestJS-API-Starter-Project1/actions/workflows/verify-starter.yml/badge.svg?branch=main)](https://github.com/talmaa402-sketch/NestJS-API-Starter-Project1/actions/workflows/verify-starter.yml?query=branch%3Amain)

Open the [Verify NestJS starter runs on main](https://github.com/talmaa402-sketch/NestJS-API-Starter-Project1/actions/workflows/verify-starter.yml?query=branch%3Amain)
and select the successful run whose commit matches the version under review.
The run summary records the full tested commit SHA, the completed setup
checks, and the actual HTTP status and body.

GitHub Actions uses a clean checkout, checks that `.env.example` is tracked
and `.env` is ignored, and follows the setup in [README.md](README.md). It
installs dependencies, copies the example settings, and starts the app without
setting up MySQL. The health check must return HTTP 200 and `{"status":"ok"}`.
