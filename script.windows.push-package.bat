@echo off
for %%I in (.) do set "CARPETA=%%~nxI"

git add package.json package-lock.json frontend/assets/lib/package.json frontend/assets/lib/package-lock.json
git commit -m "actualizacion de dependencias"
git remote set-url origin "vpsoc:/srv/git/%CARPETA%.git/"
git push origin master
pause