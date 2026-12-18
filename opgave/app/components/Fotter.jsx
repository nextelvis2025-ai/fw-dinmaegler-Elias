import "./Fotter.css";
import Link from "next/link";

export default function Fotter() {
    return (
        <footer className="parent">
            <div className="footerContent">
                <div className="LogoText">
                    <img className="Logo" src="/content/Logo.png" alt="Din Mægler" />
                    <p>
                        There are many variations of passages of Lorem Ipsum available, but the
                        majority have suffered alteration in some form, by injected humour, or
                        randomised words.
                    </p>
                </div>

                <section className="BigBox" aria-label="Kontakt os">
                    <div className="BigBoxparent">
                        <div className="TextKids1" aria-hidden="true">
                            <i className="fa-solid fa-phone" />
                        </div>
                        <p className="contactLabel">Ring til os</p>
                        <p className="TextKids3">+45 7070 4000</p>
                    </div>

                    <div className="BigBoxparent">
                        <div className="TextKids1" aria-hidden="true">
                            <i className="fa-solid fa-paper-plane" />
                        </div>
                        <p className="contactLabel">Send en mail</p>
                        <p className="TextKids3">4000@dinmaegler.com</p>
                    </div>

                    <div className="BigBoxparent">
                        <div className="TextKids1" aria-hidden="true">
                            <i className="fa-solid fa-location-dot" />
                        </div>
                        <p className="contactLabel">Butik</p>
                        <p className="TextKids3">Stændertorvet 78, 4000 Roskilde</p>
                    </div>

                    <p className="contactNote">
                        Din Mægler Roskilde, er din boligibutik i lokalområdet.
                    </p>
                </section>

                <nav className="QuickLinks" aria-label="Quick Links">
                    <h3>Quick Links</h3>
                    <div className="LinkStuff">
                        <Link href="/BoligSalg">Boliger til salg</Link>
                        <Link href="/Arbejdere">Mæglere</Link>
                        <Link href="/KontaktOs">Kontakt os</Link>
                        <Link href="/Logind">Log ind / bliv bruger</Link>
                    </div>
                </nav>

                <div className="DMS">
                    <p className="DMSLabel">Medlem af</p>
                    <p className="DMSName">DMS</p>
                    <p>Dansk Mægler Sammenslutning</p>
                </div>
            </div>

            <div className="LayoutBy">
                <p>Layout By Jit Banik 2020</p>
            </div>
        </footer>
    );
}
