#!/usr/bin/env sh
set -eu

IMAGE="${DOCKERHUB_USERNAME:-your-dockerhub-user}/prasanth-devops-portfolio:latest"
CONTAINER_NAME="portfolio-app"
HOST_PORT="${HOST_PORT:-80}"

echo "Pulling ${IMAGE}"
docker pull "${IMAGE}"

echo "Replacing ${CONTAINER_NAME}"
docker stop "${CONTAINER_NAME}" 2>/dev/null || true
docker rm "${CONTAINER_NAME}" 2>/dev/null || true

docker run -d \
  --name "${CONTAINER_NAME}" \
  --restart unless-stopped \
  -p "${HOST_PORT}:3000" \
  "${IMAGE}"

echo "Deployment complete: http://localhost:${HOST_PORT}"
