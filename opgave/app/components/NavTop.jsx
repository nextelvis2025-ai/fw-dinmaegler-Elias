import "./NavTop.css";

export default function Navtop() {
    return (

<div>
        <nav className="navtopBlue">
<div className="links">
                <p className="chiled1">4000@dinmaegler.com</p>
                <p className="chiled3">+45 7070 4000</p>
                <a className="chiled4" href="/LogInd">Log ind</a>
            </div>

        </nav>


<nav className="navtop">
            <img className="logo3" src="/content/Logo.png" alt="Din Mægler" />
            <div className="links">
                <a className="logo7" href="/">Boliger til salg</a>
                <a className="logo6" href="/frivillig">Mæglere</a>
                <a className="logo5" href="/adopter">Mine favoritter</a>
                <a className="logo4" href="/adopter">Kontakt os</a>
            </div>
        </nav>
        </div>
    )
}



{/* <nav className="navtop">
            <img className="chiled1" src="/content/Logo.png" alt="Din Mægler" />
            <div className="links">
                <a className="chiled7" href="/">Boliger til salg</a>
                <a className="chiled6" href="/frivillig">Mæglere</a>
                <a className="chiled5" href="/adopter">Mine favoritter</a>
                <a className="chiled4" href="/adopter">Kontakt os</a>
            </div>
        </nav>
        </div> */}