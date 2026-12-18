import Navtop from "./components/NavTop";
import "./globals.css"

export default function Home() {
  return (
    <>
      <Navtop />
      <div className="parentBox">
         <img className="Famely" src="/content/Famely.png" alt="" />
        <div className="DanskeHjem"><p>Vi har fulgt danskerne hjem<br></br> i snart  4 årtier</p></div>
        <div className="Synes"><p>Det synes vi siger noget om os!</p></div>
        <div className="TwoTests"><p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has normal distribution.<br></br><br></br>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p></div>
        <div className="IconsNumbers">
          <div>
          <p>4829</p>
          <p>158</p>
        </div>
        </div>
        <div className="BestSaltop"><p>Bestil et salgstjek</p></div>
        <div className="butikerTop74"><p>74 butikker</p></div>
        <div className="TilmedTop"><p>Tilmeld køberkartotek</p></div>
        <div className="BestSalbotom"><p>Med et Din Mægler Salgstjek <br></br>bliver du opdateret på værdien <br></br>af din bolig.</p></div>
        <div className="butiker74"><p>Hos Din Mægler er din bolig <br></br> til salg i alle vores 74 butikker, som er fordelt rundt om i Danmark.</p></div>
        <div className="TilmedBottom"><p>Når du er tilmeldt vores <br></br> køberkartotek, bliver du kontaktet <br></br> inden en ny bolig bliver annonceret.</p></div>
      </div>
    </>
  );
}

//bob