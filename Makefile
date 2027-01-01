# make             lance le site en local et l'ouvre dans le navigateur (Ctrl+C pour arrêter)
# make PORT=9000   utilise un autre port
# make build       génère le site dans site/, comme sur GitHub Pages

PORT ?= 8000
PYTHON := .venv/bin/python

.PHONY: serve build

serve: .venv/installed
	$(PYTHON) -m mkdocs serve --open --dev-addr 127.0.0.1:$(PORT)

build: .venv/installed
	$(PYTHON) -m mkdocs build --strict

# Crée l'environnement Python au premier lancement, et le met à jour si requirements.txt change.
.venv/installed: requirements.txt
	python3 -m venv .venv
	$(PYTHON) -m pip install --quiet -r requirements.txt
	touch $@
