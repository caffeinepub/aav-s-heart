import { Toaster } from "@/components/ui/sonner";
import { useEffect, useState } from "react";
import Layout from "./components/Layout";
import PasswordGate from "./components/PasswordGate";
import { useActor } from "./hooks/useActor";
import ExpressingPage from "./pages/ExpressingPage";
import HerHobbiesPage from "./pages/HerHobbiesPage";
import HisHobbiesPage from "./pages/HisHobbiesPage";
import HomePage from "./pages/HomePage";
import MemoriesPage from "./pages/MemoriesPage";

export type Page =
  | "home"
  | "memories"
  | "his-hobbies"
  | "her-hobbies"
  | "expressing";

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem("aav_auth") === "true";
  });
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const { actor, isFetching } = useActor();

  useEffect(() => {
    const stored = localStorage.getItem("aav_auth");
    if (stored === "true") setIsAuthenticated(true);
  }, []);

  const handleLogin = () => {
    localStorage.setItem("aav_auth", "true");
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("aav_auth");
    setIsAuthenticated(false);
    setCurrentPage("home");
  };

  if (!isAuthenticated) {
    return (
      <>
        <PasswordGate
          actor={actor}
          isFetching={isFetching}
          onSuccess={handleLogin}
        />
        <Toaster />
      </>
    );
  }

  const renderPage = () => {
    switch (currentPage) {
      case "memories":
        return <MemoriesPage />;
      case "his-hobbies":
        return <HisHobbiesPage />;
      case "her-hobbies":
        return <HerHobbiesPage />;
      case "expressing":
        return <ExpressingPage />;
      default:
        return <HomePage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <>
      <Layout
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        onLogout={handleLogout}
      >
        {renderPage()}
      </Layout>
      <Toaster />
    </>
  );
}
