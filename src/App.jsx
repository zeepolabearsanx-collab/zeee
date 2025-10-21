import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import About from "./components/About";
import Education from "./components/Education";
import Skill from "./components/Skill";
import Faq from "./components/Faq";
import Contact from "./components/Contact";
import "./App.css";

function App() {
  return (
    <div className="App">
      <Navbar />

      <section id="about">
        <About />
      </section>

      <section id="education">
        <Education />
      </section>

      <section id="skill">
        <Skill />
      </section>

      <section id="faq">
        <Faq />
      </section>

      <section id="contact">
        <Contact />
      </section>

      <Footer />
    </div>
  );
}

export default App;
