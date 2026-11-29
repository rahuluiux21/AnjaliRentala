"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { images } from "@/content/images";

const navItems = [
  ["Home", "home"],
  ["About", "about"],
  ["Education", "education"],
  ["Achievements", "achievements"],
  ["Gallery", "gallery"],
] as const;

const interests = [
  ["01", "Preventive Dentistry", "A thoughtful, proactive approach to long-term oral health.", images.examination],
  ["02", "Oral Health Awareness", "Making oral health information clear, accessible and useful.", images.instruments],
  ["03", "Patient Education", "Clear conversations that help people feel informed and confident.", images.clinic],
  ["04", "Comprehensive Dental Care", "An attentive, whole-person perspective rooted in continuous learning.", images.dentistry],
] as const;

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div className={className} initial={reduceMotion ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.16 }} transition={{ duration: 0.85, delay, ease: [0.16, 1, 0.3, 1] }}>
      {children}
    </motion.div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <nav className={`navbar ${scrolled ? "navbar-scrolled" : ""}`} aria-label="Main navigation">
      <a className="nav-brand" href="#home" onClick={() => setOpen(false)}>Anjali Rao Rentala</a>
      <button className="menu-button" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>{open ? <X size={20} /> : <Menu size={20} />}</button>
      <div className={`nav-links ${open ? "nav-open" : ""}`}>
        {navItems.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
      </div>
      <a className="nav-contact" href="#contact" onClick={() => setOpen(false)}>Contact Me <ArrowUpRight size={14} /></a>
    </nav>
  );
}

function MedalPhoto() {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div className="medal-photo" animate={reduceMotion ? undefined : { y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
      <Image src={images.goldMedal} alt="Representative photograph of a real gold medal with ribbon" fill sizes="(max-width: 760px) 92vw, 38vw" />
      <span className="medal-reflection" />
    </motion.div>
  );
}

function Hero() {
  const reduceMotion = useReducedMotion();
  return (
    <section id="home" className="hero-shell">
      <div className="hero">
        <Navbar />
        <div className="hero-content">
          <motion.div className="hero-copy" initial="hidden" animate="visible">
            <motion.p className="hero-kicker" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>BDS GRADUATE · GOLD MEDALIST</motion.p>
            <motion.h1 initial={reduceMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, delay: 0.45 }}>Anjali Rao Rentala</motion.h1>
            <motion.div className="hero-qualifications" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.58 }}>
              <p>Bachelor of Dental Surgery (BDS)</p>
              <p>Mamata Academy of Medical Sciences</p>
            </motion.div>
            <motion.p className="hero-description" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.68 }}>A BDS graduate and Gold Medalist with an interest in dentistry, continuous learning and compassionate patient care.</motion.p>
            <motion.div className="hero-actions" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.78 }}>
              <a className="button button-primary" href="#about">Explore My Journey <ArrowUpRight size={16} /></a>
              <a className="button button-secondary" href="#contact">Get In Touch</a>
            </motion.div>
          </motion.div>
          <motion.div className="hero-portrait" initial={reduceMotion ? false : { opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}>
            <Image src={images.portrait} alt="Illustration of a smiling dental professional in a modern clinic" fill priority sizes="(max-width: 760px) 92vw, 50vw" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main>
      <Hero />
      <section id="about" className="about section-pad">
        <Reveal className="section-label"><span>01</span> ABOUT ANJALI</Reveal>
        <div className="about-grid">
          <Reveal className="about-image-wrap">
            <div className="about-image"><Image src={images.portrait} alt="Illustration of a smiling dental professional in a modern clinic" fill sizes="(max-width: 760px) 92vw, 45vw" /></div>
          </Reveal>
          <Reveal className="about-copy" delay={0.12}>
            <p className="eyebrow">THE PERSON BEHIND THE DEGREE</p>
            <h2>Beyond the smile,<br />there is a <em>story.</em></h2>
            <p>Anjali Rao Rentala is a BDS graduate and Gold Medalist from Mamata Academy of Medical Sciences. Her journey reflects dedication to academic excellence, an interest in dentistry and a commitment to compassionate patient care.</p>
            <blockquote>“Every smile deserves thoughtful care, attention and confidence.”</blockquote>
          </Reveal>
        </div>
      </section>

      <section id="achievements" className="academic section-pad">
        <Reveal className="section-label"><span>02</span> ACADEMIC EXCELLENCE</Reveal>
        <div className="academic-grid">
          <Reveal className="academic-details" delay={0.18}>
            <p className="academic-kicker">ACADEMIC EXCELLENCE</p>
            <h2>Excellence is<br />never accidental.</h2>
            <h3 className="medalist-title">GOLD MEDALIST</h3>
            <p className="bds">Bachelor of Dental Surgery (BDS)</p>
            <div className="detail-rule" />
            <p className="institution">Mamata Academy of Medical Sciences</p>
            <p className="achievement-description">An achievement that reflects dedication, perseverance and commitment to academic excellence.</p>
          </Reveal>
          <Reveal className="medal-stage" delay={0.12}>
            <MedalPhoto />
          </Reveal>
        </div>
      </section>

      <section id="education" className="interests section-pad">
        <Reveal className="section-label"><span>03</span> AREAS OF INTEREST</Reveal>
        <Reveal><h2 className="section-heading">An interest in healthier,<br />happier <em>smiles.</em></h2></Reveal>
        <div className="interest-grid">
          {interests.map(([number, title, copy, src], i) => (
            <Reveal className="interest-item" key={title} delay={i * 0.07}>
              <div className="interest-image"><Image src={src} alt={title} fill sizes="(max-width: 760px) 92vw, 25vw" /><span>{number}</span></div>
              <h3>{title}</h3><p>{copy}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="philosophy" className="philosophy">
        <Image src={images.dentistry} alt="Modern dental care environment" fill sizes="100vw" />
        <div className="philosophy-overlay" />
        <Reveal className="philosophy-copy"><p>MY PHILOSOPHY</p><h2>Every smile deserves<br /><em>thoughtful care.</em></h2><span>Creating a comfortable experience through attention, compassion and a commitment to oral health.</span></Reveal>
      </section>

      <section className="journey section-pad">
        <Reveal className="section-label"><span>04</span> JOURNEY</Reveal>
        <div className="journey-grid">
          <Reveal><h2 className="section-heading">Learning with purpose.<br />Growing with <em>care.</em></h2></Reveal>
          <div className="timeline">
            {[["01", "Bachelor of Dental Surgery", "BDS"], ["02", "Mamata Academy of Medical Sciences", "Institution"], ["03", "Gold Medalist", "Academic Achievement"]].map(([num, title, label], i) => (
              <Reveal className="timeline-row" key={title} delay={i * 0.1}><span className="timeline-num">{num}</span><i /><div><p>{label}</p><h3>{title}</h3></div></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" className="gallery section-pad">
        <Reveal className="section-label"><span>05</span> IN FRAME</Reveal>
        <Reveal><h2 className="section-heading">A closer look at<br /><em>care and learning.</em></h2></Reveal>
        <div className="gallery-grid">
          {[["Dental professional in a modern clinic", images.portrait, "gallery-a"], ["Modern dental clinic", images.clinic, "gallery-b"], ["Dental examination", images.examination, "gallery-c"], ["Healthcare detail", images.healthcare, "gallery-d"], ["Natural portrait", images.lifestyle, "gallery-e"]].map(([alt, src, className], i) => (
            <Reveal className={`gallery-item ${className}`} key={alt} delay={i * 0.06}><Image src={src} alt={alt} fill sizes="(max-width: 760px) 92vw, 40vw" /><span>0{i + 1}</span></Reveal>
          ))}
        </div>
      </section>

      <section id="contact" className="contact section-pad">
        <Reveal className="contact-copy"><p className="eyebrow">START A CONVERSATION</p><h2>Let&apos;s create<br /><em>brighter smiles.</em></h2><p>For professional enquiries, collaborations and conversations, feel free to connect.</p><a className="button button-primary" href="mailto:hello@example.com">Say Hello <ArrowUpRight size={16} /></a></Reveal>
        <Reveal className="contact-details" delay={0.12}>
          <div><span>Email</span><a href="mailto:hello@example.com">hello@example.com</a></div>
          <div><span>Instagram</span><a href="#" aria-label="Instagram placeholder">@placeholder</a></div>
          <div><span>LinkedIn</span><a href="#" aria-label="LinkedIn placeholder">Add profile link</a></div>
        </Reveal>
      </section>

      <footer>
        <a href="#home" className="footer-brand">Anjali Rao Rentala</a>
        <p>BDS GRADUATE · GOLD MEDALIST</p>
        <div className="footer-bottom"><span>© 2026 Anjali Rao Rentala</span><div>{navItems.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}</div><a href="#home">Back to top <ArrowUpRight size={13} /></a></div>
      </footer>
    </main>
  );
}
