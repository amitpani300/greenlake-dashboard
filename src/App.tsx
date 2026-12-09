
import { useEffect, useState, type ReactNode } from "react";
import { Grommet } from "grommet";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import Header from "./components/Header/Header";
import PageLayout from "./components/PageLayout/PageLayout";

import Login from "./pages/Login";
import Home from "./pages/Home";
import GreenLakeIntelligence from "./pages/GreenLakeIntelligence";
import Solutions from "./pages/Solutions";
import Overview from "./components/Overview";
import DeviceOnboarding from "./pages/DeviceOnBoarding";

import { hpe } from "grommet-theme-hpe";
import { NotificationProvider } from "./components/Notification/NotificationContext";

import GreenLakeDemoLogin from "./pages/GreenLakeDemoLogin";
import GreenLakeWorkspaces from "./pages/GreenLakeWorkspaces";
import GreenLakeWorkspaceDashboard from "./pages/GreenLakeWorkSpaceDashboard";

interface ProtectedLayoutProps {
  children: ReactNode;
  onLogout: () => void;
  darkMode: boolean;
  onToggleTheme: () => void;
}

const ProtectedLayout = ({
  children,
  onLogout,
  darkMode,
  onToggleTheme,
}: ProtectedLayoutProps) => (
  <PageLayout>
    <Header
      onLogout={onLogout}
      darkMode={darkMode}
      onToggleTheme={onToggleTheme}
    />
    {children}
  </PageLayout>
);

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    localStorage.getItem("isAuthenticated") === "true"
  );

  const [isSigningIn, setIsSigningIn] = useState(false);

  const [isGreenLakeDemoAuthenticated, setIsGreenLakeDemoAuthenticated] =
    useState(
      localStorage.getItem("greenLakeDemoAuthenticated") === "true"
    );

  const [isGreenLakeDemoSigningIn, setIsGreenLakeDemoSigningIn] =
    useState(false);

  // HPE theme preference
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("hpe-theme-mode") === "dark";
  });

  // Existing application login - preserved.
  const handleLogin = async (
    email: string,
    password: string
  ): Promise<boolean> => {
    if (!email.trim() || !password.trim() || isSigningIn) {
      return false;
    }

    try {
      setIsSigningIn(true);

      await new Promise((resolve) => setTimeout(resolve, 1200));

      localStorage.setItem("isAuthenticated", "true");
      setIsAuthenticated(true);

      return true;
    } finally {
      setIsSigningIn(false);
    }
  };

  // Existing application logout - preserved.
  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    setIsAuthenticated(false);
  };

  // Separate GreenLake demo login - preserved.
  const handleGreenLakeDemoLogin = async (
    email: string,
    password: string
  ): Promise<boolean> => {
    if (isGreenLakeDemoSigningIn) return false;

    try {
      setIsGreenLakeDemoSigningIn(true);

      await new Promise((resolve) => setTimeout(resolve, 1000));

      const isValid =
        email.trim().toLowerCase() === "admin@hpe.com" &&
        password === "GreenLake@123";

      if (isValid) {
        localStorage.setItem("greenLakeDemoAuthenticated", "true");
        setIsGreenLakeDemoAuthenticated(true);
      }

      return isValid;
    } finally {
      setIsGreenLakeDemoSigningIn(false);
    }
  };

  // Separate GreenLake demo logout - preserved.
  const handleGreenLakeDemoLogout = () => {
    localStorage.removeItem("greenLakeDemoAuthenticated");
    setIsGreenLakeDemoAuthenticated(false);
  };

  // Toggle between HPE light and dark themes.
  const handleToggleTheme = () => {
    setDarkMode((previous) => !previous);
  };

  // Persist theme preference.
  useEffect(() => {
    localStorage.setItem(
      "hpe-theme-mode",
      darkMode ? "dark" : "light"
    );
  }, [darkMode]);

  return (
    <Grommet
      theme={hpe}
      full
      themeMode={darkMode ? "dark" : "light"}
    >
      <NotificationProvider>
        <BrowserRouter>
          <Routes>
            {/* Existing application login */}
            <Route
              path="/login"
              element={
                isAuthenticated ? (
                  <Navigate to="/" replace />
                ) : (
                  <Login
                    onLogin={handleLogin}
                    isSigningIn={isSigningIn}
                  />
                )
              }
            />

            {/* Existing application home */}
            <Route
              path="/"
              element={
                isAuthenticated ? (
                  <ProtectedLayout
                    onLogout={handleLogout}
                    darkMode={darkMode}
                    onToggleTheme={handleToggleTheme}
                  >
                    <Home />
                  </ProtectedLayout>
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            />

            {/* Overview */}
            <Route
              path="/overview"
              element={
                isAuthenticated ? (
                  <ProtectedLayout
                    onLogout={handleLogout}
                    darkMode={darkMode}
                    onToggleTheme={handleToggleTheme}
                  >
                    <Overview />
                  </ProtectedLayout>
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            />

            {/* Solutions */}
            <Route
              path="/solutions"
              element={
                isAuthenticated ? (
                  <ProtectedLayout
                    onLogout={handleLogout}
                    darkMode={darkMode}
                    onToggleTheme={handleToggleTheme}
                  >
                    <Solutions />
                  </ProtectedLayout>
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            />

            {/* Intelligence */}
            <Route
              path="/services/intelligence"
              element={
                isAuthenticated ? (
                  <ProtectedLayout
                    onLogout={handleLogout}
                    darkMode={darkMode}
                    onToggleTheme={handleToggleTheme}
                  >
                    <GreenLakeIntelligence />
                  </ProtectedLayout>
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            />

            {/* Device onboarding */}
            <Route
              path="/devices/onboarding"
              element={
                isAuthenticated ? (
                  <ProtectedLayout
                    onLogout={handleLogout}
                    darkMode={darkMode}
                    onToggleTheme={handleToggleTheme}
                  >
                    <DeviceOnboarding />
                  </ProtectedLayout>
                ) : (
                  <Navigate to="/login" replace />
                )
              }
            />

            {/* GreenLake demo authentication */}
            <Route
              path="/greenlake/login"
              element={
                isGreenLakeDemoAuthenticated ? (
                  <Navigate to="/greenlake/workspaces" replace />
                ) : (
                  <GreenLakeDemoLogin
                    onLogin={handleGreenLakeDemoLogin}
                    isSigningIn={isGreenLakeDemoSigningIn}
                  />
                )
              }
            />

            {/* GreenLake workspace directory */}
            <Route
              path="/greenlake/workspaces"
              element={
                isGreenLakeDemoAuthenticated ? (
                  <GreenLakeWorkspaces
                    onLogout={handleGreenLakeDemoLogout}
                    darkMode={darkMode}
                    onToggleTheme={handleToggleTheme}
                  />
                ) : (
                  <Navigate to="/greenlake/login" replace />
                )
              }
            />

            {/* Selected workspace */}
            <Route
              path="/greenlake/workspace/:workspaceId"
              element={
                isGreenLakeDemoAuthenticated ? (
                  <GreenLakeWorkspaceDashboard
                    onLogout={handleGreenLakeDemoLogout}
                    darkMode={darkMode}
                    onToggleTheme={handleToggleTheme}
                  />
                ) : (
                  <Navigate to="/greenlake/login" replace />
                )
              }
            />

            {/* Unknown routes */}
            <Route
              path="*"
              element={
                <Navigate
                  to={isAuthenticated ? "/" : "/login"}
                  replace
                />
              }
            />
          </Routes>
        </BrowserRouter>
      </NotificationProvider>
    </Grommet>
  );
}

export default App;
