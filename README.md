# KnightBite — Login Demo (static + Docker)

This repository contains a simple client-side login page that validates inputs, shows a "Successfully logged in" message, then navigates to the static `knightbite` site (assumed at `knightbite/index.html`). The project is containerized with Nginx.

## Repository structure

login-app/
├─ index.html
├─ styles.css
├─ script.js
├─ Dockerfile
├─ README.md
└─ knightbite/
└─ index.html <-- your static site files belong here


## How it works (quick)
- Client-side validation ensures username and password are not empty.
- On success: shows `Successfully logged in — Welcome, <username>!` and redirects to `knightbite/index.html`.
- The Dockerfile serves the entire repo via Nginx on port 80.

## Run locally (no Docker)
1. Place your `knightbite` static site folder inside the repository (folder name: `knightbite`).
2. Open `index.html` in a browser (double click or `Live Server` extension in VS Code).
3. Fill username / password and submit.

> **Note**: Plain file opening has some browser restrictions for `fetch` or advanced features. Use a simple local server if needed:
```bash
# using Python 3
python -m http.server 8000
# then open http://localhost:8000

Build and run with Docker

1) Build the image:
docker build -t DOCKERIZED_LOGIN_APPLICATION .

2) Run container on host port 8080:
docker run -d --name DOCKERIZED_LOGIN_APPLICATION -p 8083:80 knightbite-login

Open http://localhost:8083 in your browser. Login will redirect to http://localhost:8083/DOCKERIZED_LOGIN_APPLICATION/index.html

3)To stop & remove:
docker stop knightbite-login
docker rm knightbite-login