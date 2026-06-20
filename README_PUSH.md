# Wanted Design System — push to GitHub

This folder IS a ready-to-be-repo design system (styles.css at root, tokens/, components/, assets/).

## Push it to a new GitHub repo
1. Create an EMPTY repo on github.com (no README), e.g. `wanted-ds`.
2. From this folder, run:

   git init
   git add .
   git commit -m "Wanted Design System bundle"
   git branch -M main
   git remote add origin https://github.com/<you>/wanted-ds.git
   git push -u origin main

3. Then in your hanip.io Claude Code session, add this line to the prompt:
   "이 레포(github.com/<you>/wanted-ds)의 styles.css·tokens/·components/ 를 읽어
    토큰과 컴포넌트를 그대로 적용해라."
