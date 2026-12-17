# RACE.js · produktkort

Startkode til RACE 1: Produktkort i HTML, CSS & JS (2. semester IxD, forår 2027).

RACE.js er en fiktiv tøjbutik: *Style without exceptions.* I dag bygger du et grid af produktkort. Du starter med kort, der er skrevet i hånden i HTML, og slutter med en løsning, hvor der ikke står ét eneste produkt i HTML'en. JavaScript laver alle kortene ud fra en liste med data.

| Fil | Indhold |
| --- | --- |
| `index.html` | Siden med header, footer og to produktkort skrevet i hånden |
| `styles.css` | Design tokens som CSS-variabler og styling af header, produktkort og footer. Den er færdig, så du skal ikke ændre i den |
| `products.js` | Alle produkterne som et array af objekter. Du får brug for den i trin 5 |
| `images/` | Et billede til hvert produkt |
| `favicon.svg` | Semikolon-ikonet i browserfanen |
| `app.js` | Tom. Her skriver du din kode |

## Kør projektet

Åbn `index.html` med **Live Server** i VS Code, og hav console i DevTools åben, mens du arbejder. `app.js` er et modul (`type="module"`), så siden virker ikke, hvis du bare dobbeltklikker på filen.

## Hvorfor arbejder vi os frem trin for trin?

Du kunne skrive den færdige løsning på ti linjer. Men så ser du ikke, *hvorfor* den ser sådan ud. Hvert trin herunder løser et problem, som det forrige trin har vist dig:

1. HTML i hånden virker, men hvert nyt produkt er kopieret kode.
2. Et objekt adskiller data fra HTML, og en funktion laver HTML'en ud fra dataene.
3. Funktionen kan genbruges, men du skriver stadig én linje pr. produkt.
4. Et array og en løkke laver alle kortene, uanset hvor mange der er.
5. Dataene flytter ud i deres egen fil, og koden, der viser dem, er den samme.

Efter hvert trin virker siden. Hvis noget går i stykker, så gå tilbage til det sidste tjek, der virkede.

## Trin 1 · HTML i hånden

Kopiér et af kortene i `index.html`, og lav et tredje kort til **Callback Hoodie** (`Hoodies`, `599`, `images/callback-hoodie.webp`).

**Tjek:** Der er tre kort på siden.

**Hvorfor videre?** RACE.js har 9 produkter, og en rigtig webshop har hundredvis. Hvert kort er den samme HTML med andre værdier. Skal designet af kortet ændres, skal du rette det i alle kort.

## Trin 2 · Ét produkt som data

**2a. Et objekt.** Lav et objekt i `app.js` til Hello World Tee med `name`, `category`, `price` og `image`, og gem det i `const tee`. Log `tee` og `tee.name` i console.

**Tjek:** Du kan se objektet og navnet i console.
**Prøv en fejl:** Log `tee.nmae`. Du får `undefined`, ikke en fejl. Det er værd at kende, når en værdi mangler på siden.

**2b. Ét kort ud fra objektet.** Kopiér HTML'en til Hello World Tee-kortet fra `index.html` ind i en template literal (backticks) i `app.js`. Erstat værdierne med `${tee.name}`, `${tee.price}` osv. Find griddet med `document.querySelector("#product-grid")`, og tilføj kortet med `innerHTML +=`. Slet derefter Hello World Tee-kortet i `index.html`.

**Tjek:** Kortet ser ud som før, men det kommer nu fra JavaScript. Det står sidst i griddet, fordi `+=` tilføjer til sidst.
**Prøv en fejl:** Skriv `${tee}` i stedet for `${tee.name}`. Så står der `[object Object]` på kortet.

**2c. Pak det ind i en funktion.** Flyt koden fra 2b ind i en funktion `renderProduct(product)`, og brug `product` i stedet for `tee` inde i funktionen. Kald den med `renderProduct(tee)`.

**Tjek:** Siden ser ud præcis som før. Det er pointen: funktionen ændrer ikke, *hvad* der sker. Den gør bare koden genbrugelig.

## Trin 3 · Genbrug funktionen

Lav et objekt til Runtime Sneakers og et til Callback Hoodie, og kald `renderProduct` med hvert af dem. Slet de sidste hardcodede kort i `index.html`, så `#product-grid` er tom.

**Tjek:** Tre kort, og alle kommer fra JavaScript.

Læg mærke til **parameter vs. argument**: inde i funktionen hedder produktet altid `product` (parameteren). Det, du sender med, er `tee`, `sneakers` eller `hoodie` (argumentet).

**Hvorfor videre?** Du skriver stadig én linje pr. produkt. Med 9 produkter er det 9 kald, og du skal selv huske at tilføje et nyt, hver gang der kommer et produkt.

## Trin 4 · En liste og en løkke

**4a. Et array.** Saml de tre objekter i `const products = [tee, sneakers, hoodie]`. Log `products.length` og `products[1].name`.

**Tjek:** `3` og `Runtime Sneakers`.
**Prøv en fejl:** Log `products[3]`. Du får `undefined`, fordi arrays tæller fra 0.

**4b. En løkke, der logger.** Lav en `for...of`-løkke over `products`, der logger hvert navn.

**Tjek:** Tre navne i console.

**4c. En løkke, der viser kortene.** Kald `renderProduct(product)` i løkken i stedet for at logge, og slet de tre enkelte kald. Pak løkken ind i en funktion `renderProducts()`, og kald den.

**Tjek:** Tre kort, og der står ikke et eneste produktnavn i løkken.

**Hvorfor videre?** Løkken er ligeglad med, hvor mange produkter der er. Men dataene ligger stadig midt i din kode.

## Trin 5 · Data fra en anden fil

Slet dine tre objekter og arrayet i `app.js`. Importér i stedet produkterne øverst i filen:

```js
import { products } from "./products.js";
```

**Tjek:** Ni kort, og du har ikke ændret en eneste linje i `renderProduct` eller `renderProducts`.
**Typisk fejl:** Glemmer du at slette dit eget array, står der i console, at `products` allerede er erklæret (`has already been declared`). Der må kun være ét `products`.

Det er hele idéen: koden, der viser produkterne, er den samme, uanset hvor dataene kommer fra. I RACE 4 kommer de fra en JSON-fil, og i Web App kommer de fra en database.

## Næste gang

I RACE 2 bygger du det samme grid i React. `renderProduct(product)` bliver til en komponent, `ProductCard`, og løkken bliver til `map()`.
