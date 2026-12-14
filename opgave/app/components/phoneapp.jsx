import Image from "next/image";
import "./phoneapp.css";

export default function PhoneApp() {
  return (
    <section className="phone-app" aria-labelledby="phone-app-title">
      <div className="phone-app__inner">
        <div className="phone-app__content">
          <h2 className="phone-app__title" id="phone-app-title">
            Hold dig opdateret
            <br />
            på salgsprocessen
          </h2>
          <p className="phone-app__description">
            Når du sælger din bolig hos Din Mægler, kommunikerer du nemt med den
            ansvarlige mægler eller butik med vores app. Her kan du også se
            statistik på interessen for din bolig i alle vores salgskanaler.
          </p>
          <div className="phone-app__stores" aria-label="Download appen">
            <a
              className="phone-app__store phone-app__store--google"
              href="https://play.google.com/store/apps"
              target="_blank"
              rel="noreferrer"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M3.3 2.8c-.2.3-.3.7-.3 1.2v16c0 .5.1.9.3 1.2L12 12 3.3 2.8Zm1.4-.8L14 10.3l2.8-2.8L6.2 1.3C5.7 1 5.1 1 4.7 2Zm11.7 8.3L19.6 12l-3.2 1.7L13.4 12l3-1.7ZM14 13.7 4.7 22c.5 1 1.2 1 1.7.7l10.4-6.2-2.8-2.8Z" />
              </svg>
              <span>Google Play</span>
            </a>
            <a
              className="phone-app__store phone-app__store--apple"
              href="https://www.apple.com/app-store/"
              target="_blank"
              rel="noreferrer"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M16.4 12.8c0-2 1.6-3 1.7-3.1a3.7 3.7 0 0 0-2.9-1.6c-1.2-.1-2.3.7-2.9.7-.6 0-1.5-.7-2.5-.7a3.9 3.9 0 0 0-3.3 2c-1.4 2.4-.4 6 1 8 .7 1 1.4 2.1 2.4 2.1s1.3-.7 2.5-.7 1.6.7 2.6.7 1.7-1 2.3-2a8.6 8.6 0 0 0 1-2.2 3.4 3.4 0 0 1-1.9-3.2ZM14.5 6.8a3.6 3.6 0 0 0 .8-2.6 3.7 3.7 0 0 0-2.4 1.2 3.4 3.4 0 0 0-.8 2.5 3.1 3.1 0 0 0 2.4-1.1Z" />
              </svg>
              <span>Apple Store</span>
            </a>
          </div>
        </div>
        <div className="phone-app__mockups" aria-label="Din Mægler app">
          <Image
            className="phone-app__mockup phone-app__mockup--back"
            src="/content/phone1.png"
            alt="Din Mægler app med boligsøgning"
            width={270}
            height={425}
            sizes="(max-width: 700px) 42vw, 270px"
          />
          <Image
            className="phone-app__mockup phone-app__mockup--front"
            src="/content/phone2.png"
            alt="Din Mægler app med boligoplysninger"
            width={272}
            height={425}
            sizes="(max-width: 700px) 42vw, 270px"
          />
        </div>
      </div>
    </section>
  );
}
