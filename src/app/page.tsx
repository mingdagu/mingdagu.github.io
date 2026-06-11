import Certifications from "@/components/Certifications";
import Competencies from "@/components/Competencies";
import Contact from "@/components/Contact";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Languages from "@/components/Languages";
import { LanguageProvider } from "@/components/LanguageProvider";
import Summary from "@/components/Summary";
import Tools from "@/components/Tools";
import WorkSamples from "@/components/WorkSamples";

export default function Home() {
  return (
    <LanguageProvider>
      <Header />
      <main>
        <Hero />
        <Summary />
        <Competencies />
        <Experience />
        <Education />
        <WorkSamples />
        <Tools />
        <Certifications />
        <Languages />
        <Contact />
      </main>
      <Footer />
    </LanguageProvider>
  );
}
