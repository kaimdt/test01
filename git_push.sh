#!/usr/bin/env bash
set -euo pipefail

cd /home/hermes/test01

# Git init
git init
git config user.name "kaimdt"
git config user.email "kaimdt@users.noreply.github.com"
git remote add origin https://github.com/kaimdt/test01.git 2>/dev/null || git remote set-url origin https://github.com/kaimdt/test01.git

# Branch - den von github_take_task erstellten Branch verwenden
git checkout -b "feat/issue-1-fuege-eine-reactjs-seite-hinzu"

# Files adden
git add .
git status

# Committen
git commit -m "feat: fuege ReactJS Seite hinzu (Vite 8 + React 19 + Tailwind CSS v4)

- Initiales React-Projekt mit Vite 8 als Build-Tool
- React 19 mit JSX und Strict Mode
- Tailwind CSS v4 fuer Utility-First Styling
- Responsive Landingpage (Desktop, Tablet, Mobile)
- Hero-Sektion mit Live-Uhr
- Features-Uebersicht (6 Karten)
- Tech-Stack-Tabelle
- Footer mit Navigation
- Moderne dunkle Aesthetik mit Indigo/Violet/Fuchsia-Akzenten

Closes #1"

# Pushen
git push -u origin "feat/issue-1-fuege-eine-reactjs-seite-hinzu" 2>&1

echo "PUSH_DONE"

# PR erstellen
if command -v gh &>/dev/null; then
  echo "GH_AVAILABLE"
  gh pr create \
    --base main \
    --head "feat/issue-1-fuege-eine-reactjs-seite-hinzu" \
    --title "Fuege eine ReactJS Seite hinzu" \
    --body 'ReactJS Seite mit Vite 8 + React 19 + Tailwind CSS v4 erstellt.

Features:
- Vite 8 als Build-Tool
- React 19 mit JSX
- Tailwind CSS v4 fuer Styling
- Responsive Design (Desktop, Tablet, Mobile)
- Moderne Landingpage mit Hero, Features, Tech-Stack und Footer

Closes #1'
  echo "PR_CREATED"
else
  echo "GH_NOT_FOUND"
fi

echo "DONE"
