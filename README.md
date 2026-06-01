# Prasanth DevOps Portfolio - CI/CD Pipeline Project

This repository is a production-style DevOps portfolio project. It packages a resume portfolio website as a small Node.js web service, validates it with automated tests, builds a Docker image, pushes the image to DockerHub, and deploys it to a Linux server through GitHub Actions.

## What This Project Demonstrates

- Node.js web app with static resume portfolio content
- Health check endpoint for container monitoring
- Automated test stage using Node's built-in test runner
- Docker image build with a non-root runtime user
- Docker Compose for local container testing
- GitHub Actions CI/CD pipeline
- DockerHub image publishing
- SSH-based deployment to an EC2 or Linux VM

## Architecture

```text
Developer Push
     |
     v
GitHub Repository
     |
     v
GitHub Actions
  - checkout
  - run tests
  - build Docker image
  - smoke test /healthz
  - push to DockerHub
  - deploy over SSH
     |
     v
Linux Server / EC2
     |
     v
Docker Container on port 80
```

## Repository Structure

```text
.
|-- .github/workflows/ci-cd.yml
|-- public/index.html
|-- scripts/deploy.sh
|-- src/server.js
|-- test/server.test.js
|-- Dockerfile
|-- docker-compose.yml
|-- package.json
`-- README.md
```

## Run Locally

Install Node.js 20 or later, then run:

```bash
npm test
npm start
```

Open:

```text
http://localhost:3000
```

Health check:

```text
http://localhost:3000/healthz
```

## Run With Docker

```bash
docker build -t prasanth-devops-portfolio:local .
docker run --rm -p 3000:3000 prasanth-devops-portfolio:local
```

Or:

```bash
docker compose up --build
```

## GitHub Actions Secrets

The CI job runs automatically on every push and pull request. DockerHub publishing and server deployment are disabled by default so the pipeline can pass before you connect external accounts.

To enable DockerHub publishing, add this repository variable:

```text
ENABLE_DOCKERHUB_PUBLISH=true
```

Then add these repository secrets:

```text
DOCKERHUB_USERNAME
DOCKERHUB_TOKEN
```

To enable server deployment, add this repository variable:

```text
ENABLE_SERVER_DEPLOY=true
```

Then add these repository secrets:

```text
SERVER_HOST
SERVER_USER
SERVER_SSH_KEY
```

The pipeline will still run tests and Docker build checks for pull requests. DockerHub publishing and deployment run only after pushing to the `main` branch and enabling the matching repository variables.

## Deployment Target

The deployment job expects a Linux server with Docker installed. For an AWS EC2 demo, open inbound HTTP port `80` and SSH port `22`, then store the server details in GitHub Secrets.

Manual deployment from the server:

```bash
export DOCKERHUB_USERNAME=your-dockerhub-user
sh scripts/deploy.sh
```

## Resume Talking Points

- Built a CI/CD pipeline using GitHub Actions for automated test, Docker build, image publishing, and deployment.
- Containerized a Node.js portfolio service using Docker with a health check and non-root runtime user.
- Implemented smoke testing in CI to verify the running container before publishing.
- Automated deployment to a Linux server using DockerHub and SSH-based release commands.
