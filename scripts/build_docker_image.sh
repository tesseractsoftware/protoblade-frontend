#!/usr/bin/env bash
# Build protoblade-frontend Docker image and save it as a tarball.
#
# Image name: protoblade-frontend
# Tags:       :latest plus git tag at HEAD, else short commit
#
# Usage:
#   ./scripts/build_docker_image.sh
#
# Environment:
#   OUTPUT_DIR          Directory for the saved tarball, default: dist/docker
#   DOCKER_PLATFORM     Optional platform, e.g. linux/amd64
#   DOCKER_BUILD_EXTRA  Extra args passed to docker build, e.g. --no-cache

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
FRONTEND_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
IMAGE_NAME="protoblade-frontend"
OUTPUT_DIR="${OUTPUT_DIR:-$FRONTEND_DIR/dist/docker}"

log() { printf '==> %s\n' "$*"; }

resolve_version() {
  local version
  if version="$(git -C "$FRONTEND_DIR" describe --tags --exact-match 2>/dev/null)"; then
    printf '%s' "$version"
    return
  fi
  git -C "$FRONTEND_DIR" rev-parse --short HEAD
}

sanitize_tag() {
  local raw="$1"
  printf '%s' "$raw" | tr -c 'a-zA-Z0-9_.-' '-' | sed 's/^-*//;s/-*$//'
}

if [ ! -f "$FRONTEND_DIR/Dockerfile" ]; then
  echo "ERROR: Dockerfile not found at $FRONTEND_DIR/Dockerfile" >&2
  exit 1
fi

VERSION="$(resolve_version)"
TAG="$(sanitize_tag "$VERSION")"
FULL_IMAGE="${IMAGE_NAME}:${TAG}"
TARBALL_NAME="${IMAGE_NAME}-${TAG}.tar"
TARBALL_PATH="$OUTPUT_DIR/$TARBALL_NAME"

mkdir -p "$OUTPUT_DIR"

log "Version label: $VERSION (docker tag: $TAG)"
log "Building $FULL_IMAGE and ${IMAGE_NAME}:latest"

cd "$FRONTEND_DIR"

build_args=(--tag "$FULL_IMAGE" --tag "${IMAGE_NAME}:latest" -f Dockerfile .)

if [ -n "${DOCKER_PLATFORM:-}" ]; then
  build_args=(--platform "$DOCKER_PLATFORM" "${build_args[@]}")
fi

if [ -n "${DOCKER_BUILD_EXTRA:-}" ]; then
  # shellcheck disable=SC2206
  extra=($DOCKER_BUILD_EXTRA)
  build_args=("${extra[@]}" "${build_args[@]}")
fi

docker build "${build_args[@]}"

log "Saving image to $TARBALL_PATH"
docker save --output "$TARBALL_PATH" "$FULL_IMAGE" "${IMAGE_NAME}:latest"

log "Done."
log "  Images:   $FULL_IMAGE, ${IMAGE_NAME}:latest"
log "  Archive:  $TARBALL_PATH"
log "  Load:     docker load -i $TARBALL_PATH"
log "  Run:      docker run --rm -p 3000:80 ${IMAGE_NAME}:latest"