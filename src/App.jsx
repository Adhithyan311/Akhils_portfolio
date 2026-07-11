import Hero from "./sections/Hero/Hero";
import Story from "./sections/Story/Story";
import Navbar from "./components/Navbar/Navbar";
import Journey from "./sections/Journey/Journey";
import Expertise from "./sections/Expertise/Expertise";
import Experience from "./sections/Experience/Experience";
import Achievements from "./sections/Achievements/Achievements";
import Certifications from "./sections/Certifications/Certifications";
import Contact from "./sections/Contact/Contact";
import CustomCursor from "./components/CustomCursor/CustomCursor";

function App() {
  return (
    <>
      <CustomCursor />
      <Navbar />

      <Hero />

      <Story />

      <Journey />

      <Expertise />

      <Experience />

      <Achievements />

      <Certifications />

      <Contact />
    </>
  );
}

export default App;