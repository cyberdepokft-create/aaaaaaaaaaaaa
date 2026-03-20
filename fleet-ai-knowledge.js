window.FLEET_AI_KNOWLEDGE = [
  {
    page: 1,
    title: 'Több eszközös belépés',
    text: 'Ha az admin felületen létrehozott felhasználó másik telefonon vagy számítógépen nem tud belépni, akkor valószínűleg helyi mód aktív. Helyi módban az adatok csak annak az egy böngészőnek a localStorage tárhelyén vannak, ezért más eszközön nem látszanak. Több eszközös működéshez központi backend kell.'
  },
  {
    page: 2,
    title: 'Központi backend URL beállítása',
    text: 'Ha a frontendet GitHub Pagesre vagy más statikus tárhelyre teszed, a belépő képernyőn a Központi backend URL mezőbe a Netlify backend teljes domainjét kell megadni, például https://sajat-backend.netlify.app. Ugyanezt az URL-t minden eszközön ugyanúgy kell megadni.'
  },
  {
    page: 3,
    title: 'Netlify deploy javaslat',
    text: 'A legegyszerűbb és legbiztosabb megoldás, ha a teljes projekt Netlify Import from Git módban fut. Ebben az esetben a frontend és a Netlify Functions ugyanarról a domainről érhető el, ezért a belépés, a felhasználókezelés és a foglalások központilag, minden eszköz között szinkronizáltan működnek.'
  },
  {
    page: 4,
    title: 'Miért nem működik az AI chat',
    text: 'Az AI chat központi backenddel működik. Ha nincs elérhető /api/chat végpont, vagy nincs beállítva OPENAI_API_KEY a Netlify környezeti változók között, akkor a távoli AI válasz nem fog működni. Ebben a csomagban van helyi tudásalapú tartalék válasz is, így a chat ilyenkor is tud alapvető segítséget adni.'
  },
  {
    page: 5,
    title: 'Helyi mód jelentése',
    text: 'Helyi módban a rendszer csak egyetlen böngészőben működik. Az adminból létrehozott felhasználók, foglalások és módosítások nem kerülnek központi szerverre, ezért más eszközön vagy másik böngészőben nem jelennek meg. Helyi mód inkább tesztelésre vagy ideiglenes használatra jó.'
  },
  {
    page: 6,
    title: 'GitHub Pages és Netlify együtt',
    text: 'Lehet úgy is használni a projektet, hogy a frontend GitHub Pagesen fut, miközben a backend Netlifyn van. Ehhez a Netlify backend URL-jét kell megadni a belépő oldalon. A backendnek engedélyeznie kell a CORS kéréseket, különben a böngésző blokkolni fogja a kapcsolatot.'
  },
  {
    page: 7,
    title: 'OPENAI API kulcs beállítása',
    text: 'Netlifyban a Site configuration vagy Environment variables részen add hozzá az OPENAI_API_KEY környezeti változót. Opcionálisan az OPENAI_MODEL is megadható. Ha ez hiányzik, a távoli AI válasz helyett csak a helyi tudásalapú asszisztens tud segíteni.'
  },
  {
    page: 8,
    title: 'Mit ellenőrizz deploy után',
    text: 'Deploy után ellenőrizd, hogy a /api/fleet és a /api/chat végpontok működnek-e, a Netlify Functions valóban települtek-e, és a frontend ugyanazt a központi backend URL-t használja minden eszközön. Ha a belépő oldalon Helyi mód figyelmeztetés látszik, akkor még nem központi szerverrel dolgozol.'
  }
];
