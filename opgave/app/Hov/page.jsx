import Navtop from "../components/NavTop";
import Fotter from "../components/Fotter";
import ErrorPage from "../components/ErrorPage";

export const metadata = {
  title: "Hov! | Din Mægler",
  description: "Der opstod en fejl på siden.",
};

export default function Hov() {
  return (
    <>
      <Navtop />
      <ErrorPage
        title="Hov!"
        message="Du er landet på en side, der ikke virker endnu."
        actionHref="/"
        actionLabel="Tilbage til forsiden"
      />
      <Fotter />
    </>
  );
}
