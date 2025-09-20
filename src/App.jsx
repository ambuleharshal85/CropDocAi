import { useState, useEffect } from "react";
import { onAuthStateChanged, signInAnonymously } from "firebase/auth";
import { auth } from "./firebase";

import Header from "./components/Header";
import Footer from "./components/Footer";
import AuthModal from "./components/AuthModal";

import HomePage from "./pages/HomePage";
import ProfilePage from "./pages/ProfilePage";
import ScanCropPage from "./pages/ScanCropPage";
import FertilizerPage from "./pages/FertilizerPage";
import GrowthAnalysisPage from "./pages/GrowthAnalysisPage";
import IrrigationPage from "./pages/IrrigationPage";
import CropInfoPage from "./pages/CropInfoPage";

export default function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("home");
  const [authModalOpen, setAuthModalOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) setUser(firebaseUser);
      else signInAnonymously(auth);
    });
    return () => unsubscribe();
  }, []);

  const navigateTo = (newPage) => setPage(newPage);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header user={user} onProfileClick={() => setPage("profile")} onAuthClick={() => setAuthModalOpen(true)} />

      <main className="flex-grow">
        {page === "home" && <HomePage navigateTo={navigateTo} />}
        {page === "profile" && <ProfilePage />}
        {page === "scan" && <ScanCropPage navigateTo={navigateTo} />}
        {page === "fertilizers" && <FertilizerPage />}
        {page === "growth" && <GrowthAnalysisPage />}
        {page === "irrigation" && <IrrigationPage />}
        {page === "info" && <CropInfoPage />}
      </main>

      <Footer />
      <AuthModal open={authModalOpen} onClose={() => setAuthModalOpen(false)} />
    </div>
  );
}
