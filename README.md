# RACE.js · produktkort

Startkode til RACE 1: Produktkort i HTML, CSS & JS (2. semester IxD, forår 2027).

RACE.js er en fiktiv tøjbutik: *Style without exceptions.* Din opgave er at vise produkterne fra `products.js` som et grid af produktkort med JavaScript.

| Fil | Indhold |
| --- | --- |
| `index.html` | Siden med header, footer og en tom `#product-grid` |
| `styles.css` | Design tokens som CSS-variabler og styling af header, produktkort og footer. Den er færdig, så du skal ikke ændre i den |
| `products.js` | Produkterne som et array af objekter (`export`) |
| `images/` | Et billede til hvert produkt |
| `favicon.svg` | Semikolon-ikonet i browserfanen |
| `app.js` | Importerer produkterne og logger dem i console. Her skriver du din kode |

## Kør projektet

Åbn `index.html` med **Live Server** i VS Code, og åbn console i DevTools. Her kan du se arrayet med produkterne. `app.js` er et modul (`type="module"`), så siden virker ikke, hvis du bare dobbeltklikker på filen.

Fra RACE 2 bygger du det samme grid i et nyt React-projekt med Vite.
