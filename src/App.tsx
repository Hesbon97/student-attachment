// src/App.tsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Header } from "./components/Header";
import { HomePage } from "./components/HomePage";
import { AboutPage } from "./components/AboutPage";
import { VacanciesPage } from "./components/VacanciesPage";
import { CompanyDashboard } from "./components/CompanyDashboard";
import Register from "./auth/register";
import { AuthProvider } from "./contexts/AuthContext";
import { Toaster } from "sonner";
import { OfflineApplicationsIndicator } from "./components/OfflineApplicationsIndicator";
import { FirebaseStatusIndicator } from "./components/FirebaseStatusIndicator";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/vacancies" element={<VacanciesPage />} />
          <Route path="/dashboard" element={<CompanyDashboard />} />
          <Route path="/register" element={<Register />} />
          {/* optional: unknown urls → home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Toaster position="top-right" />
        <FirebaseStatusIndicator />
        <OfflineApplicationsIndicator />
      </BrowserRouter>
    </AuthProvider>
  );
}