# Kodi burim i maketeve

Këta skedarë krijojnë [maketet UI](../maketet-ui.md). Nuk janë kodi i aplikacionit.

- `src/` ka një skedar për çdo ekran, ndërsa `src/lib.mjs` ka pjesët e përbashkëta dhe të dhënat shembull.
- Tekstet shkruhen `[[shqip|anglisht|italisht]]`.
- `build.mjs` krijon 33 faqe (11 ekrane në tri gjuhë) dhe `canvas.json` te `root/project/`.

```bash
mkdir -p root/project
node build.mjs
```

Faqet e krijuara hapen në kanavacën e dizajnit në Claude, sepse u duhet skedari `support.js` i saj, që nuk është në këtë repo. Për t'i parë pa të, përdorni [fotot](../ekranet.md).
