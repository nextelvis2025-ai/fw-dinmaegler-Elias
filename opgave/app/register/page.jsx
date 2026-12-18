import Navtop from "../components/NavTop";
import Fotter from "../components/Fotter";
import LogInd from "../components/LogInd";

export default function Register() {
  return (
    <>
      <Navtop />
      <LogInd initialMode="register" />
      <Fotter />
    </>
  );
}
