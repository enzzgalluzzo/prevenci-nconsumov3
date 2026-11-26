#!/usr/bin/env bash
# Reduce PNG de revisión a 960x540 en stills/revision/mini/. Uso: scripts/reducir.sh a.png b.png ...
mkdir -p stills/revision/mini
for f in "$@"; do npx remotion ffmpeg -y -loglevel error -i "$f" -vf scale=960:540 "stills/revision/mini/$(basename "$f")" 2>&1 | grep -v Warning; done
