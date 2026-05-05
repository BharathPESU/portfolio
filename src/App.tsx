import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/sections/Hero";
import StatsBar from "@/sections/StatsBar";
import Projects from "@/sections/Projects";
import Achievements from "@/sections/Achievements";
import Certificates from "@/sections/Certificates";
import Skills from "@/sections/Skills";
import HueRotateList from "@/sections/HueRotateList";
import Contact from "@/sections/Contact";

function App() {
  return (
    <div className="min-h-screen w-full" style={{ background: "#0A0A0A" }}>
      <Navbar />
      <Hero />
      <StatsBar />
      <Projects />
      <Achievements />
      <Certificates />
      <Skills />
      <HueRotateList />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
