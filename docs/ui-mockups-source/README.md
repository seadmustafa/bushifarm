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

`grafika.mjs` krijon banerat, paletën dhe figurat te `../images/grafika/`, nga fotot e ekraneve dhe fotot te `../images/foto/`. I duhet paketa `playwright`.

```bash
node grafika.mjs            # të gjitha
node grafika.mjs etapat     # vetëm një
```

## Fotot

Fotot janë te `../images/foto/`, me [burimin dhe licencën e secilës](../dizajni/fotot.md). Në kod thirren me emër, për shembull `photo('kullota')`.

- `node build.mjs` i kopjon fotot pranë faqeve, për ta parë maketin lokalisht.
- `node build.mjs online` përdor adresat te `fotot.json`, ku fotot janë ngarkuar në maketin e klikueshëm.

Për të vendosur një foto të fermës, zëvendësoni skedarin me të njëjtin emër. Për maketin online, ngarkojeni edhe atje dhe ndryshoni adresën te `fotot.json`.
