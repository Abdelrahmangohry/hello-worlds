# Hello, World(s)! — Solar System Explorer

[![CI](https://github.com/Abdelrahmangohry/hello-worlds/actions/workflows/ci.yml/badge.svg)](https://github.com/Abdelrahmangohry/hello-worlds/actions/workflows/ci.yml)

An interactive, lightweight Solar System Explorer web application packaged with Nginx in Docker and ready for deployment on Google Cloud Run.

## Tech Stack

- **Frontend:** Vanilla HTML5, CSS3, and JavaScript (`index.html`, `styles.css`, `script.js`)
- **Containerization:** Nginx (`nginx:alpine`) serving static assets on port `8080` via `Dockerfile`
- **Cloud Hosting:** Google Cloud Run with `--max-instances=1` cost-cap protection and `.gcloudignore` privacy filtering (excluding `.git`, `.gitignore`, and Markdown files from Cloud Build uploads)

## Project Structure

```text
hello-worlds/
├── Dockerfile       # Nginx Alpine container configured for port 8080
├── .gcloudignore    # Excludes .git, .gitignore, and *.md from Cloud Run builds
├── index.html       # Solar System Explorer markup
├── styles.css       # Styling and layout
└── script.js        # Interactive solar system exploration logic
```

## Run Locally

### Option 1: Docker

```bash
docker build -t hello-worlds .
docker run --rm -p 8080:8080 hello-worlds
```

Then open `http://localhost:8080` in your browser.

### Option 2: Static Server

```bash
python -m http.server 8080
```

## Deploy to Google Cloud Run

Deploy from source with a single-instance cost cap:

```bash
gcloud run deploy hello-worlds \
  --source . \
  --region us-central1 \
  --allow-unauthenticated \
  --max-instances=1
```
