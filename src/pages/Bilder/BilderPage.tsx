import { useEffect } from "react";
import { Link } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import { motion, useReducedMotion } from "framer-motion";
import { WEDDING } from "../../config";
import heartMark from "../../assets/icons/heart-mark.svg";
import backgroundImage from "../../assets/background-images/puss.jpg";
import "./BilderPage.scss";

export function BilderPage() {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const previousTitle = document.title;
    document.title = `Bilder – ${WEDDING.couple}`;
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <div className="bilder-page">
      <div
        className="bilder-page__bg"
        style={{ backgroundImage: `url(${backgroundImage})` }}
        aria-hidden="true"
      />
      <div className="bilder-page__veil" aria-hidden="true" />

      <motion.main
        className="bilder-page__card"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.55,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <p className="bilder-page__eyebrow">{WEDDING.couple}</p>
        <h1 className="bilder-page__title">Bilder från bröllopet</h1>
        <img className="bilder-page__heart" src={heartMark} alt="" />
        <p className="bilder-page__date">
          {WEDDING.dateLong} · Hossmo
        </p>
        <p className="bilder-page__intro">
          Tack för att ni firade dagen med oss. I albumet samlar vi bilderna
          från bröllopet – titta gärna igenom dem och lägg till era egna.
        </p>

        <a
          className="bilder-page__cta"
          href={WEDDING.photosAlbumUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Öppna albumet
          <span className="visually-hidden">
            {" "}
            i Google Foto (öppnas i ny flik)
          </span>
        </a>

        <ol className="bilder-page__steps">
          <li>
            <strong>Titta</strong>
            <span>Bläddra bland alla bilder i det delade albumet.</span>
          </li>
          <li>
            <strong>Ladda upp</strong>
            <span>
              Tryck på plus-tecknet och välj bilder från mobilen. Du behöver
              vara inloggad på ett Google-konto.
            </span>
          </li>
        </ol>

        <div className="bilder-page__qr">
          <QRCodeSVG
            value={WEDDING.photosAlbumUrl}
            size={148}
            level="M"
            title="QR-kod till bröllopsalbumet"
          />
          <p>Skanna för att öppna albumet i mobilen</p>
        </div>

        <Link to="/" className="bilder-page__home">
          Till startsidan
        </Link>
      </motion.main>
    </div>
  );
}
