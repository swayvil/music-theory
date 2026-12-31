#!/usr/bin/env bash
# Lance le site en local, avec rechargement automatique à chaque modification.
# Usage : ./serve.sh [port]   (8000 par défaut)
set -euo pipefail
cd "$(dirname "$0")"

PORT="${1:-8000}"

# Premier lancement : crée l'environnement Python et installe MkDocs.
if ! .venv/bin/python -c "import material" 2>/dev/null; then
  echo "Installation de MkDocs Material dans .venv…"
  python3 -m venv --clear .venv
  .venv/bin/python -m pip install --quiet "mkdocs-material>=9,<10"
fi

echo "Site : http://127.0.0.1:$PORT  (Ctrl+C pour arrêter)"
exec .venv/bin/python -m mkdocs serve --dev-addr "127.0.0.1:$PORT"
