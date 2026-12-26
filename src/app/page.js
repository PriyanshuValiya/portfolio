import Navbar from "@/components/Navbar";
import Header from "@/components/Header";
import Skill from "@/components/Skill";
import Project from "@/components/Project";
import Contribution from "@/components/Contribution";
import Experience, { Education } from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div>
      <Navbar />
      <Header />
      <Skill />
      <Project />
      <Contribution />
      <Experience />
      <Education />
      <Contact />
      <Footer />
    </div>
  );
}
