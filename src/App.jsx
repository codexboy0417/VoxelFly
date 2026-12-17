import { useCallback, useState } from "react";

import SplashScreen from "./components/SplashScreen";
import LoginPage from "./components/LoginPage";
import Dashboard from "./components/dashboard/Dashboard";

import "./App.css";

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [showLogin, setShowLogin] = useState(true);
  const [showDashboard, setShowDashboard] = useState(false);

  const handleSplashComplete = useCallback(() => {
    setShowSplash(false);
  }, []);

  const handleLogin = useCallback(() => {
    setShowLogin(false);
    setShowDashboard(true);
  }, []);

  const handleLogout = useCallback(() => {
    setShowDashboard(false);
    setShowLogin(true);
  }, []);

  return (
    <>
      {showSplash ? (
        <SplashScreen onComplete={handleSplashComplete} />
      ) : showLogin ? (
        <LoginPage onLogin={handleLogin} />
      ) : showDashboard ? (
        <Dashboard onLogout={handleLogout} />
      ) : null}
    </>
  );
}

export default App;