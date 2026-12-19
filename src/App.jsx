import Footer from "./sections/Footer";
import Contact from "./sections/Contact";
import Experience from "./sections/Experience";
import Hero from "./sections/Hero";
import ShowcaseSection from "./sections/ShowcaseSection";
import Navbar from "./components/NavBar";
import About from "./sections/about";
import Tech from "./sections/Tech";
import Certificates from "./sections/Certificates";
import CommandPalette from "./components/CommandPalette";

const App = () => (
  <>
    <CommandPalette />
    <Navbar />
    <Hero />
    <About />
    <Experience />
    <ShowcaseSection />
    <Tech />
    <Certificates />
    <Contact />
    <Footer />
  </>
);

export default App;
