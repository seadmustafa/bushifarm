# Kodi burim i maketeve

Këta skedarë krijojnë [maketet UI](../dizajni/ekranet.md). Nuk janë kodi i aplikacionit.

- `src/` ka një skedar për çdo ekran, ndërsa `src/lib.mjs` ka pjesët e përbashkëta dhe të dhënat shembull.
- Tekstet shkruhen `[[shqip|anglisht|italisht]]`.
- `build.mjs` krijon 33 faqe (11 ekrane në tri gjuhë) dhe `canvas.json` te `root/project/`.

```bash
mkdir -p root/project
node build.mjs
```

Faqet e krijuara hapen në kanavacën e dizajnit në Claude, sepse u duhet skedari `support.js` i saj, që nuk është në këtë repo. Për t'i parë pa të, përdorni [fotot](../dizajni/galeria.md).

## Grafikat e dokumentacionit

`grafika.mjs` krijon banerat, paletën dhe figurat te `../images/grafika/`, nga fotot e ekraneve dhe ilustrimet e `src/lib.mjs`. I duhet paketa `playwright`.

```bash
node grafika.mjs            # të gjitha
node grafika.mjs etapat     # vetëm një
```

Animacioni `turne.gif` është regjistruar veçmas nga maketet.
