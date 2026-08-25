# Docker Setup for React + Vite App

This project is containerized using Docker with a Node.js 24 Alpine image.

## Dockerfile Overview

- **Base Image:** `node:24-alpine`
- **Working Directory:** `/app`
- **Port Exposed:** `5173` (Vite dev server)
- **Command:** Runs `npm run dev` inside the container

---

## Docker Commands

### 1. Build the Docker Image

Run the following command in the project root directory to build the Docker image tagged as `vite-test`:

```sh
docker build -t vite-test .
```

### 2. Run the Docker Container

Run the container mapping host port `5173` to container port `5173`:

```sh
docker run -p 5173:5173 vite-test
```

Once running, access the application in your browser at `http://localhost:5173`.
