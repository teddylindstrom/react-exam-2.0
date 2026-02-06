# Teddys React exam

# 🎬 Movie Explorer – React-projekt

Detta projekt är en webbapplikation byggd med React där användaren kan utforska och söka efter filmer.
Applikationen hämtar filmdata från The Movie Database (TMDB) API och presenterar informationen i ett
modernt gränssnitt inspirerat av Netflix.

Projektet är framtaget som en del av en examinationsuppgift med fokus på
komponentbaserad utveckling, API-hantering och användning av React Hooks.

---

## 📌 Projektbeskrivning

Applikationen visar en lista med populära filmer vid start och ger användaren möjlighet att söka efter specifika filmer via ett sökfält. Varje film visas som ett kort med poster och titel.
Projektet innehåller även separata sidor för information om projektet samt en kontaktsida
med ett formulär.

Syftet med projektet är att visa förståelse för hur man:
- Hämtar och hanterar data från ett externt API
- Arbetar med state och hooks i React
- Bygger återanvändbara komponenter
- Skapar ett användarvänligt och responsivt gränssnitt

---

## 🚀 Funktioner

- Visa populära filmer
- Söka efter filmer via API
- Visa filmkort med bild och titel
- Netflix-inspirerad layout
- About-sida med projektinformation
- Contact-sida med formulär

---

## 🛠️ Tekniker som används

- React
- JavaScript (ES6)
- Vite
- CSS (Grid & Flexbox)
- The Movie Database (TMDB) API

---

## ⚙️ Installation och start av projektet

Följ stegen nedan för att köra projektet lokalt.

### 1. Klona projektet

Öppna terminalen och kör följande kommando:

```bash
git clone https://github.com/teddylindstrom/react-exam

Gå sedan in i projektmappen:
cd react-exam

###2. Installera beroenden
npm install

###3. Starta utvecklingsservern
När installationen är klar, starta projektet med:
npm run dev

###4. Öppna applikationen i webbläsaren

När servern körs visas en lokal adress i terminalen.
Öppna webbläsaren och gå till:
http://localhost:XXXX (siffror visas där X står)


I appen kan du sen klicka dig runt bland olika filmer, söka efter filmer och även fylla i ett kontaktformulär.


###Vad jag har lärt mig

Genom detta projekt har jag fått erfarenhet av:

Att arbeta med externa API:er

Att använda React Hooks som useState och useEffect

Att bygga och strukturera ett React-projekt

Att hantera användarinput via formulär

Att dokumentera ett projekt på ett tydligt sätt


### Tekniska val - reflektion

- Mapp och filstrukturen.
  Jag har delat upp projektet i 
  mappar för komponenter, sidor
  och styling för att skapa en
  tydlig och bra struktur. 
  Komponenterna ligger i en egen
  fil tillsammans med sin CSS,
  vilket gör koden mer 
  överskådlig och enklare att 
  underhålla. Strukturen gör 
  det också lättare att bygga
  vidare på projektet utan 
  att behöva ändra befintlig kod.

- Routing-upplägg
  Jag har använt React Router för
  att skapa navigation mellan olika
  sidor i applikationen, till 
  exempel Home, Watchlist och About.
  Detta gör att applikationen 
  fungerar som en Single Page 
  Application, där innehållet 
  uppdateras utan att sidan laddas
  om. Routing gör användarupplevelsen
  snabbare och mer lik en riktig 
  webbapplikation.

- Komponentindelning
  Applikationen är uppdelad i mindre
  komponenter, där varje komponent
  har ett tydligt ansvar. 
  Till exempel hanterar Watchlist
  -komponenten logik för att lägga
  till och visa filmer, medan 
  andra komponenter ansvarar för 
  navigation och layout. Det gör
  koden mer läsbar och enklare 
  att felsöka samt vidareutveckla.

- Props-lösning
  Props används för att skicka data 
  och funktioner mellan komponenterna. 
  Detta gör att komponenterna blir mer
  återanvändbara och inte beroende av
  varandras interna logik. Genom att
  använda props kan jag hålla 
  komponenterna enkla och tydligt 
  definiera vilken data de behöver
  för att fungera.

- State-lösning
  Jag använder Reacts useState-hook
  för att hantera applikationens state,
  till exempel listan med filmer i 
  watchlisten. Staten ligger i 
  Watchlist-komponenten eftersom det
  är där den används. För att behålla
  användarens data mellan sidbyten
  och omladdningar sparas watchlisten
  även i localStorage, vilket gör 
  applikationen mer användarvänlig. 

- Varför har du valt det API du valt?
  Jag har valt att använda The Movie
  Database (TMDB) API eftersom det 
  erbjuder ett stort och aktuellt utbud
  av filmer med tillhörande information
  som affischer och titlar. API:t är 
  väldokumenterat och lätt att använda 
  tillsammans med fetch i JavaScript. 
  Det passade bra för projektets syfte
  att skapa en film-watchlist med riktiga 
  filmdata.