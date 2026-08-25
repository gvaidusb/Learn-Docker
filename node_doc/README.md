# Node.js Express App - Dockerization Guide 🐳

A complete guide to dockerizing a Node.js Express application using ES Modules (`import`/`export`), Dockerfiles, `.dockerignore`, environment variables, and Docker CLI commands.

---

## 📁 Project Structure

```text
node_doc/
├── .dockerignore       # Files and folders to exclude from Docker build context
├── .env                # Local environment variables
├── Dockerfile          # Docker container configuration and build instructions
├── index.js            # Main Express server file (ES Module format)
├── package.json        # Node.js project metadata and dependencies
├── package-lock.json   # Exact dependency version lock file
└── README.md           # Project documentation and Docker usage guide
```

---

## 🛠️ Prerequisites

Before getting started, make sure you have the following installed:
- [Node.js](https://nodejs.org/) (v18 or higher)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) running on your system

---

## ⚙️ Application Setup & Configuration

### 1. `package.json`
To use modern ES Module syntax (`import express from "express"`), `"type": "module"` must be set in `package.json`:

```json
{
  "name": "node_doc",
  "version": "1.0.0",
  "main": "index.js",
  "type": "module",
  "scripts": {
    "start": "node index.js"
  },
  "dependencies": {
    "express": "^5.2.1"
  }
}
```

### 2. `index.js`
A standard Express application listening on the specified `PORT`:

```javascript
import express from "express";

const app = express();
const port = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send("Hello World from dockerized app!");
});

app.listen(port, () => {
    console.log(`Docker App listening on port ${port}`);
});
```

---

## 🐳 Docker Configuration Explained

### 1. `Dockerfile`

The `Dockerfile` defines how to package the Node.js application into a lightweight container image using `node:24-alpine`:

```dockerfile
# Base image: Official lightweight Node.js Alpine Linux image
FROM node:24-alpine 

# Set working directory inside container
WORKDIR /app

# Copy package definition files first (optimizes Docker layer caching)
COPY package*.json ./

# Install dependencies inside container
RUN npm install

# Copy remaining source code into container
COPY . . 

# Set environment variable inside container
ENV PORT=3000

# Document exposed port
EXPOSE 3000

# Command to execute when container starts
CMD ["npm", "run", "start"]
```

#### Key Dockerfile Best Practices Used:
- **Layer Caching**: `COPY package*.json ./` followed by `RUN npm install` runs before copying source code (`COPY . .`). This prevents unnecessary `npm install` executions during rebuilds if only application code changes.
- **Alpine Base Image**: `node:24-alpine` creates minimal image sizes (~170MB vs ~1GB for standard Node images).
- **EXPOSE 3000**: Informs Docker that the process inside listens on port 3000.

---

### 2. `.dockerignore`

The `.dockerignore` file prevents copying unnecessary files (like local `node_modules` or build artifacts) into the image during `COPY . .`:

```text
node_modules
Dockerfile
.dockerignore
.git
npm-debug.log
```

> **Why is ignoring `node_modules` important?**  
> Local `node_modules` may contain platform-specific binaries compiled for your host OS (e.g., Windows/macOS), which can crash inside the Linux container. Running `RUN npm install` inside Docker ensures clean, native Linux dependency builds.

---

## 🚀 Building & Running with Docker

### 1. Build the Docker Image

Build the container image and tag it as `express-app`:

```bash
docker build -t express-app .
```

### 2. Run the Docker Container

Run the container, mapping host port `3000` to container port `3000`:

```bash
docker run -p 3000:3000 express-app
```

### 3. Run in Detached Mode (Background)

To run the container in background (detached) mode with a custom container name:

```bash
docker run -d -p 3000:3000 --name my-express-container express-app
```

Open your browser and visit:  
👉 `http://localhost:3000`

---

## 📋 Useful Docker Commands

| Command | Description |
| :--- | :--- |
| `docker build -t express-app .` | Build Docker image with tag `express-app` |
| `docker run -p 3000:3000 express-app` | Run image interactively mapping port 3000 |
| `docker run -d -p 3000:3000 express-app` | Run container in background (detached mode) |
| `docker ps` | List active running containers |
| `docker ps -a` | List all containers (including stopped) |
| `docker logs <container_id>` | View container stdout/stderr logs |
| `docker stop <container_id>` | Gracefully stop a running container |
| `docker rm <container_id>` | Remove a stopped container |
| `docker rmi express-app` | Delete Docker image |
| `docker exec -it <container_id> sh` | Open shell inside running Alpine container |

---

## ⚡ Common Errors & Troubleshooting

### 1. `SyntaxError: Cannot use import statement outside a module`
- **Cause**: Using ES6 `import` syntax without configuring Node.js to support ES Modules.
- **Fix**: Add `"type": "module"` to `package.json`.

### 2. `TypeError: res.semd is not a function`
- **Cause**: Typo in Express response object method call.
- **Fix**: Replace `res.semd(...)` with `res.send(...)` in `index.js`.

### 3. Port binding issues (`port already in use`)
- **Cause**: Another container or local Node process is using port 3000.
- **Fix**: Map a different host port: `docker run -p 8080:3000 express-app` (access at `http://localhost:8080`).
