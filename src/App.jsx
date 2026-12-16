import { BrowserRouter as Router } from "react-router-dom";
import Navbar from "./components/NavBar";
import AppRoutes from "./AppRoutes";
import useTheme from "./hooks/useTheme";

function App() {
  const [isDark, setIsDark] = useTheme();

  return (
    <div className="relative min-h-screen bg-bg font-sans text-ink">
      <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Navbar isDark={isDark} setIsDark={setIsDark} />
        <main className="relative z-10 w-full">
          <AppRoutes />
        </main>
      </Router>
    </div>
  );
}

export default App;
