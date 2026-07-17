#!/usr/bin/env bash
# ============================================================
# Git-Setup für kaimdt/test01 — ReactJS Seite
# Ausführung: bash setup_git.sh
# ============================================================
set -euo pipefail

REPO_DIR="/home/hermes/test01"
BRANCH="feat/issue-1-füge-eine-reactjs-seite-hinzu"
REMOTE_SSH="git@github.com:kaimdt/test01.git"
REMOTE_HTTPS="https://github.com/kaimdt/test01.git"

cd "$REPO_DIR"

echo "=== 1. Git initialisieren ==="
git init
git config user.name "kaimdt"
git config user.email "kaimdt@users.noreply.github.com"

echo "=== 3. Remote hinzufügen (HTTPS) ==="
git remote add origin "$REMOTE_HTTPS" 2>/dev/null || git remote set-url origin "$REMOTE_HTTPS"

echo "=== 3. Branch erstellen ==="
git checkout -b "$BRANCH"

echo "=== 4. Dateien hinzufügen ==="
git add .

echo "=== 5. Status prüfen ==="
git status

echo "=== 6. Commit ==="
git commit -m "feat: füge ReactJS Seite hinzu (Vite 8 + React 19 + Tailwind CSS v4)

- Initiales React-Projekt mit Vite 8 als Build-Tool
- React 19 mit JSX und Strict Mode
- Tailwind CSS v4 für Utility-First Styling
- Responsive Landingpage (Desktop, Tablet, Mobile)
- Hero-Sektion mit Live-Uhr
- Features-Übersicht (6 Karten)
- Tech-Stack-Tabelle
- Footer mit Navigation
- Moderne dunkle Ästhetik mit Indigo/Violet/Fuchsia-Akzenten

Closes #1"

echo "=== 7. Pushen zum Remote ==="
git push -u origin "$BRANCH"

echo ""
echo "=== 8. GitHub CLI: Pull Request (falls gh installiert) ==="
if command -v gh &>/dev/null; then
  gh pr create \
    --base main \
    --head "$BRANCH" \
    --title "Füge eine ReactJS Seite hinzu" \
    --body 'ReactJS Seite mit Vite 8 + React 19 + Tailwind CSS v4 erstellt.

Features:
- Vite 8 als Build-Tool
- React 19 mit JSX
- Tailwind CSS v4 für Styling
- Responsive Design (Desktop, Tablet, Mobile)
- Moderne Landingpage mit Hero, Features, Tech-Stack und Footer

Closes #1'
  echo "✅ Pull Request erfolgreich erstellt!"
else
  echo "⚠️  'gh' (GitHub CLI) nicht gefunden. Pull-Request-Zusammenfassung:"
  echo "   Repository: kaimdt/test01"
  echo "   Base: main  ←  Head: $BRANCH"
  echo "   Titel: Füge eine ReactJS Seite hinzu"
  echo "   → Manuell erstellen: https://github.com/kaimdt/test01/pull/new/$BRANCH"
fi

echo ""
echo "=== ✅ ALLE SCHRITTE ABGESCHLOSSEN ==="
