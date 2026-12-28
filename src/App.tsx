import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import { useEffect } from "react";
import { About } from "./components/About";
import { Activity } from "./components/Activity";
import { Contact } from "./components/Contact";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { Projects } from "./components/Projects";
import { Stack } from "./components/Stack";

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });

  useEffect(() => {
    let frame = 0;
    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        document.documentElement.style.setProperty("--spot-x", `${event.clientX}px`);
        document.documentElement.style.setProperty("--spot-y", `${event.clientY}px`);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-ink-950" />
        <div className="bg-grid mask-top absolute inset-0 opacity-70" />
        <div className="absolute -top-48 left-[6%] size-[34rem] rounded-full bg-cyan-500/[0.09] blur-[140px]" />
        <div className="absolute right-[-10%] top-[18%] size-[40rem] rounded-full bg-violet-600/[0.10] blur-[160px]" />
        <div className="absolute bottom-[-12%] left-[28%] size-[32rem] rounded-full bg-pink-500/[0.06] blur-[150px]" />
        <div className="bg-noise absolute inset-0 opacity-[0.035] mix-blend-overlay" />
      </div>
      <div aria-hidden="true" className="spotlight pointer-events-none fixed inset-0 -z-10" />
      <motion.div
        className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-cyan-400 via-violet-500 to-pink-400"
        style={{ scaleX }}
      />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Stack />
        <Projects />
        <Activity />
        <Contact />
      </main>
    </MotionConfig>
  );
}
