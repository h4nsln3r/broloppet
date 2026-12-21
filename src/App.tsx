import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import { ParallaxProvider } from "react-scroll-parallax";

import "./styles/app.scss";
import { WeddingPage } from "./pages/Wedding/WeddingPage";

// Verktygssidorna laddas först vid behov – de drar in Supabase/QR-bibliotek
// som inte behövs för huvudsidan.
const FotoPage = lazy(() =>
  import("./pages/Foto/FotoPage").then((m) => ({ default: m.FotoPage }))
);
const FotoAdminPage = lazy(() =>
  import("./pages/Foto/FotoAdminPage").then((m) => ({
    default: m.FotoAdminPage,
  }))
);
const QRCodePage = lazy(() =>
  import("./pages/QrCode/QRCodePage").then((m) => ({ default: m.QRCodePage }))
);
const BilderPage = lazy(() =>
  import("./pages/Bilder/BilderPage").then((m) => ({ default: m.BilderPage }))
);

export default function App() {
  return (
    <ParallaxProvider>
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<WeddingPage />} />
          <Route path="/foto" element={<FotoPage />} />
          <Route path="/foto/admin" element={<FotoAdminPage />} />
          <Route path="/qrcode" element={<QRCodePage />} />
          <Route path="/bilder" element={<BilderPage />} />
        </Routes>
      </Suspense>
    </ParallaxProvider>
  );
}