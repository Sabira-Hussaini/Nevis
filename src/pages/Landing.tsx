import Navbar from "../components/layout/Navbar";
import Hero from "../components/landing/Hero";
import Features from "../components/landing/Features";
import EditorPreview from "../components/landing/EditorPreview";
import UseCases from "../components/landing/UseCases";
import Pricing from "../components/landing/Pricing";
import FinalCTA from "../components/landing/FinalCTA";
import Footer from "../components/layout/Footer";

export default function Landing() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Features />
        <EditorPreview />
        <UseCases />
        <Pricing />
        <FinalCTA />
      </main>

      <Footer />
    </>
  );
}