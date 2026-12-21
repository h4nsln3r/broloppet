import { useEffect } from "react";
import { Link } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import { motion, useReducedMotion } from "framer-motion";
import { WEDDING } from "../../config";
import heartMark from "../../assets/icons/heart-mark.svg";
import backgroundImage from "../../assets/background-images/puss.jpg";
import "./PhotosPage.scss";

export function PhotosPage() {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const previousTitle = document.title;
    document.title = `Bilder – ${WEDDING.couple}`;
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <div className="photos-page">
      <div
        className="photos-page__bg"
        style={{ backgroundImage: `url(${backgroundImage})` }}
        aria-hidden="true"
      />
      <div className="photos-page__veil" aria-hidden="true" />

      <motion.main
        className="photos-page__card"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.55,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <p className="photos-page__eyebrow">{WEDDING.couple}</p>
        <h1 className="photos-page__title">Bilder från bröllopet</h1>
        <img className="photos-page__heart" src={heartMark} alt="" />
        <p className="photos-page__date">
          {WEDDING.dateLong} · Hossmo
        </p>
        <p className="photos-page__intro">
          Tack för att ni firade dagen med oss. I albumet samlar vi bilderna
          från bröllopet. Titta och lägg gärna till era egna :)
        </p>

        <a
          className="photos-page__cta"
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

        <div className="photos-page__qr">
          <QRCodeSVG
            value={WEDDING.photosAlbumUrl}
            size={148}
            level="M"
            title="QR-kod till bröllopsalbumet"
          />
          <p>Skanna för att öppna albumet i mobilen</p>
        </div>

        <Link to="/" className="photos-page__home">
          Till startsidan
        </Link>
      </motion.main>
    </div>
  );
}
