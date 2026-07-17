#!/usr/bin/env bash
cd /home/hermes/test01
git init
git config user.name "kaimdt"
git config user.email "kaimdt@users.noreply.github.com"
git remote add origin https://github.com/kaimdt/test01.git 2>/dev/null || git remote set-url origin https://github.com/kaimdt/test01.git
git checkout -b "feat/issue-1-fuege-eine-reactjs-seite-hinzu"
git add .
git status
git commit -m "feat: fuege ReactJS Seite hinzu (Vite 8 + React 19 + Tailwind CSS v4)"
git push -u origin "feat/issue-1-fuege-eine-reactjs-seite-hinzu" 2>&1
gh pr create --base main --head "feat/issue-1-fuege-eine-reactjs-seite-hinzu" --title "Fuege eine ReactJS Seite hinzu" --body "$(cat /home/hermes/test01/PR_BODY.md)" 2>&1
echo "DONE"
