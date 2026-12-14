import Navtop from "../components/NavTop";
import Medarbejdere from "../components/Medarbejdere";
import Fotter from "../components/Fotter";

export default function Arbejdere() {
  return (
    <>
      <Navtop />
      <main>
        <header className="medarbejdere-page__header">
          <h1>Kontakt en medarbejder</h1>
        </header>
        <Medarbejdere randomize={false} />
      </main>
      <Fotter />
    </>
  );
}
