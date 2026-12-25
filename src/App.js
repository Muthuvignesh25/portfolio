import Header from "./components/Header/Header";
import NavBar from "./components/Header/NavBar/NavBar";
import Skills from "./components/Skills/Skills";
import Experience from "./components/Experience/Experience";
import Achievements from "./components/Achievements/Achievements";
import Certifications from "./components/Certifications/Certifications";
import Contact from "./components/Contact/Contact";
import Background from "./components/ui/Background";
import { showAchievements } from "./data/content";
import useTheme from "./hooks/useTheme";

function App() {
  const [theme, toggleTheme] = useTheme();
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Background />
      <NavBar theme={theme} onToggleTheme={toggleTheme} />
      <main id="main">
        <Header />
        <Skills />
        <Experience />
        {showAchievements && <Achievements />}
        <Certifications />
        <Contact />
      </main>
    </>
  );
}

export default App;
