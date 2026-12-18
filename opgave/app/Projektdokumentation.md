Netlify: https://agent-6b25089f5ad7763b7db83--fw-dinmaegler-elias.netlify.app/



Elev: Elias Elvis Boelsbjerg
Hold: WU15
Repository: https://github.com/nextelvis2025-ai/fw-dinmaegler-Elias
Tredjepartskode: fra Copilot, Egil, Stack Overflow og Next.js


Brugernavn og adgangskode

En person skal selv oprette en konto til hjmmensiden med en email og adgangskode.
For at oprete en konto, gå til “/register” på hjmmensiden, efter du har lavet en konto gå til “/Logind” nu har du evnen til at lave favoritter og se dem når du gå til “/favoritter”.



Funktioner

Jeg har lavet en boligformidlingsside med boligoversigt, boligdetaljer, medarbejderprofiler, kontaktformular, login/registrering, favoritboliger og nyhedsbrevstilmelding. Boliger og medarbejdere hentes fra det udleverede API, mens relevante brugerhandlinger sender data tilbage til API'et.
Projektet er delt op i sider og genbrugelige komponenter. Det gør det lettere at ændre en del uden at skrive hele siden om og at burge det jeg har lavet her til fremtidig projekter.



Teknologi-stack

Jeg har anvent mig af
Next.js 
React
CSS
API



Eksempel: hente og vise boliger

I `app/components/Boliger.jsx` hentes data😱 fra API'et og omsættes til en liste af React-komponenter:

```jsx
async function BoligerContent() {
  const homes = await api.homes.list({ limit: 4 });

  return (
    <div className="Boligerparent">
      {homes.map((home) => (
        <Boligkort key={home.id} home={home} />
      ))}
    </div>
  );
}
```

Sådan virker koden


"Boligkort" modtager et boligobjekt og viser adresse, pris og øvrige oplysninger. Det samme kort kan derfor genbruges på forsiden, boligoversigten og favoritlisten.


Function “BoligerContent()” definerer en funktion. “async” markerer funktionen som asynkron. Den kan derfor bruge “await” fordi API-kald tager tid og ikke giver resultatet med det samme. 

“const homes” opretter variablen “homes”. "const" betyder, at variablen ikke senere får tildelt en helt ny værdi forde den er en constant. Selve arrayets indhold bruges her som den liste af boliger, API'et returnerer.

“api.homes.list({ limit: 4 })” kalder projektets fælles API-klient. Objektet "{ limit: 4 }" er en parameter, der beder om højst fire boliger. API-klienten laver forespørgslen og giver boligdataene tilbage.

“await” venter på svaret fra API-kaldet, før linjerne efter kaldet bruger “homes” det gør det muligt at skrive den asynkrone kode i en læsbar rækkefølge.

“homes.map((home) => (” går igennem arrayet “homes”. “map” er en array-metode, der kører callback-funktionen én gang for hvert element og laver et nyt array med resultatet. Det er her listens loop-lignende gennemløb sker: for hver bolig kaldes komponenten "Boligkort".

“key={home.id}” giver hvert kort en unik nøgle. React bruger nøglen til at genkende listeelementer, hvis listen ændrer sig, så den kan opdatere de rigtige elementer.

“return ” skiver hvad der er lavet us.




Begrundelse for valg

Next.js blev valgt forde det er det vi abjer i og fordi opgaven indeholder flere sider, dynamiske URL'er og API-data. App Router giver en tydelig struktur, hvor mapper og page filer definerer ruterne. Layout og fælles komponenter som navigation og footer kan genbruges, og sider med data😨 kan hente dette på serveren i stedet for at skulle bygge alt i browseren.




Alternativ løsning uden Next.js

Det ville være muligt at lave projektet med almindelig HTML, CSS og JavaScript. Forskellen ville især være, at flere dele skulle bygges og forbindes manuelt:

Hver side skulle have sin egen HTML fil eller en selvbygget routingløsning.

Kald til API'et, indlæsningsvisninger, fejlbeskeder og tomme resultater skulle håndteres manuelt på hver side.


Klienttilstand for login og favoritter skulle synkroniseres mellem sider. Det ville kræve egen kode til token, browserlager, opdatering af knapper og API-kald.




Vurdering

Jeg synes, jeg er kommet godt i mål med projektet og mener det ser godt ud og fungerer godt. Jeg har stadig svært ved API-kodning, men Egil var rigtig god til at sætte mig ind i de ting, jeg havde svært ved.




Skalering 

Hvis siden skulle håndtere flere boliger og brugere, ville jeg hente boligdata i mindre portioner med pagination og filtrere dem på serveren. Caching af boligdata og optimering af billeder kunne også gøre siden hurtigere. Til sidst ville jeg tilføje overvågning af fejl og svartider, så problemer bliver opdaget, når trafikken vokser.
