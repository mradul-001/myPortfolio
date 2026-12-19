import { useEffect } from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Intro from "../components/Intro";
import Experience from "../components/Experience";
import Projects from "../components/Projects";
import Footer from "../components/Footer";

function Home({ scrollTo }) {
  useEffect(() => {
    if (!scrollTo) return;
    document.getElementById(scrollTo)?.scrollIntoView({ behavior: "instant" });
    window.history.replaceState(null, "", `${import.meta.env.BASE_URL}#${scrollTo}`);
  }, [scrollTo]);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Intro />
        <Experience />
        <Projects />
        <div className="gap" aria-hidden="true" />
      </main>
      <Footer />
    </>
  );
}

export default Home;
