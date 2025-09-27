"use client";

import { motion } from "framer-motion";
import Navigation from "@/components/navigation";
import Hero from "@/components/hero";
import About from "@/components/about";
import Work from "@/components/work";
import TeamCollaboration from "@/components/team-collaboration";
import Research from "@/components/research";
import Skills from "@/components/skills";
import Achievements from "@/components/achievements";
import Testimonials from "@/components/testimonials";
import Contact from "@/components/contact";
import Footer from "@/components/footer";

const pageVariants = {
  initial: { opacity: 0 },
  in: { opacity: 1 },
  out: { opacity: 0 },
};

const pageTransition = {
  type: "tween",
  ease: "anticipate",
  duration: 0.4,
};

export default function Home() {
  return (
    <motion.main
      className="min-h-screen"
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
    >
      <Navigation />
      <Hero />
      <About />
      <Work />
      <TeamCollaboration />
      <Research />
      <Skills />
      <Achievements />
      <Testimonials />
      <Contact />
      <Footer />
    </motion.main>
  );
}
