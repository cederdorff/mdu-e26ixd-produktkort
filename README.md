# RACE.js · produktkort

RACE's eksempel til RACE 1: Produktkort i HTML, CSS & JS (2. semester IxD, forår 2027).

RACE.js er en fiktiv tøjbutik: *Style without exceptions.* Et produkt-grid i vanilla JavaScript: data i et array af objekter, `renderProduct()` og `renderProducts()`, og ét kort pr. produkt med `for...of` og `innerHTML`.

| Fil | Indhold |
| --- | --- |
| `index.html` | Siden med header, footer og en tom `#product-grid` |
| `styles.css` | Design tokens som CSS-variabler, styling af header, produktkort og footer, og responsive regler nederst |
| `products.js` | Produkterne som et array af objekter (`export`) |
| `favicon.svg` | Semikolon-ikonet i browserfanen |
| `app.js` | Importerer produkterne og viser dem med `renderProduct()` og `renderProducts()` |

## Kør projektet

Åbn `index.html` med **Live Server** i VS Code. `app.js` er et modul (`type="module"`), så siden virker ikke, hvis du bare dobbeltklikker på filen.

Fra RACE 2 bygger du det samme grid i et nyt React-projekt med Vite. Se `mdu-e26ixd-webshop`.
