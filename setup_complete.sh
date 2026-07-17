#!/bin/bash
set -euo pipefail

cd /home/hermes/test01

echo "=== 1. git init ==="
git init 2>&1

echo "=== 2. git config ==="
git config user.name "kaimdt"
git config user.email "kaimdt@users.noreply.github.com"

echo "=== 3. git remote ==="
git remote add origin https://github.com/kaimdt/test01.git 2>/dev/null || git remote set-url origin https://github.com/kaimdt/test01.git

echo "=== 4. git checkout branch ==="
git checkout -b feat/issue-1-fuege-eine-reactjs-seite-hinzu 2>&1

echo "=== 5. git add ==="
git add . 2>&1

echo "=== 6. git status ==="
git status 2>&1

echo "=== 7. git commit ==="
git commit -m "feat: fuege ReactJS Seite hinzu (Vite 8 + React 19 + Tailwind CSS v4)" 2>&1

echo "=== 8. git push ==="
git push -u origin feat/issue-1-fuege-eine-reactjs-seite-hinzu 2>&1

echo "=== 9. gh pr create ==="
gh pr create --base main --head feat/issue-1-fuege-eine-reactjs-seite-hinzu --title "Fuege eine ReactJS Seite hinzu" --body "$(cat /home/hermes/test01/PR_BODY.md)" 2>&1

echo "=== 10. DONE ==="
