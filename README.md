# React Docker Practice

A small React app built with Vite. Use it to practice running a frontend locally and inside Docker.

## Run locally

Install [Node.js](https://nodejs.org/), then run:

```sh
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Run with Docker

Install [Docker Desktop](https://www.docker.com/products/docker-desktop/), then run from the project folder:

```sh
docker compose up --build
```

Open [http://localhost:5173](http://localhost:5173). Press `Ctrl+C` to stop the app.
