import { Navigate, Route, Routes } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import WheelPage from "./pages/WheelPage";
import LoadingPage from "./pages/LoadingPage";
import BlackjackPage from "./pages/BlackjackPage";
import PasswordRevealPage from "./pages/PasswordRevealPage";
import HorseRacePage from "./pages/HorseRacePage";
import WordlePage from "./pages/WordlePage";
import DashboardPage from "./pages/DashboardPage";
import NotFoundPage from "./pages/NotFoundPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/wheel" element={<WheelPage />} />
      <Route path="/loading" element={<LoadingPage />} />
      <Route path="/blackjack" element={<BlackjackPage />} />
      <Route path="/password-reveal" element={<PasswordRevealPage />} />
      <Route path="/horse-race" element={<HorseRacePage />} />
      <Route path="/wordle" element={<WordlePage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/home" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
