"use client";

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import styles from './page.module.css';

const fadeUp: any = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.1 }
  }
};

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const { clientX, clientY, currentTarget } = e;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const x = ((clientX - left) / width) * 100;
    const y = ((clientY - top) / height) * 100;
    setMousePos({ x, y });
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main>
      {/* Header - Netguru Style */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}
      >
        <div className={styles.headerLeft}>
          <a href="#" className={styles.logo}>
            <span className={styles.logoMark}>AG</span>
            <span className={styles.logoText}>consultancies</span>
          </a>
        </div>

        <nav className={`${styles.mainNav} ${mobileMenuOpen ? styles.active : ''}`}>
          <a href="#services">Services</a>
          <a href="#commerce">Commerce</a>
          <a href="#solutions">Solutions</a>
          <a href="#clients">Clients</a>
          <a href="#about">About us</a>
          <a href="#insights">Insights</a>
        </nav>

        <div className={styles.headerRight}>
          <a href="#book" className="btn-outline" style={{ padding: '0.75rem 1.25rem' }}>Book Appointment</a>
          <a href="#hire" className="btn-primary" style={{ marginLeft: '1rem', padding: '0.75rem 1.25rem' }}>Hire Us &rarr;</a>
          <button
            className={styles.mobileMenuBtn}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </motion.header>

      {/* Hero Section - theme--dark */}
      <section
        className={`theme--dark ${styles.heroSection}`}
        id="home"
        onMouseMove={handleMouseMove}
      >
        {/* Background Video */}
        <video
          className={styles.heroVideoBackground}
          autoPlay
          loop
          muted
          playsInline
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>
        <div
          className={styles.heroOverlay}
          style={{
            background: `radial-gradient(circle at ${mousePos.x}% ${mousePos.y}%, rgba(212, 175, 55, 0.5) 0%, rgba(43, 27, 70, 0.65) 45%, rgba(22, 22, 22, 0.95) 100%)`
          }}
        ></div>

        <div className={`container ${styles.heroContainer}`}>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className={styles.heroContent}
          >
            <motion.h1 variants={fadeUp} className={styles.heroHeadline}>
              <span className={styles.goldenAccent}>AG</span> Consultancies
            </motion.h1>
            <motion.p variants={fadeUp} className={styles.heroSubhead}>
              We are a premier technical consulting firm. We provide world-class full-stack development, technical architecture, and elite SEO ecosystems to scale your digital presence.
            </motion.p>
            <motion.div variants={fadeUp} className={styles.heroActionGroup}>
              <a href="#hire" className="btn-primary" style={{ marginRight: '1rem', padding: '1rem 2rem' }}>Hire Us &rarr;</a>
              <a href="#book" className="btn-outline" style={{ padding: '1rem 2rem' }}>Book an Appointment</a>
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className={styles.heroLogos}
          >
            <motion.span variants={fadeUp} className={styles.trustedBy}>Trusted by:</motion.span>
            <div className={styles.logoRow}>
              <motion.div variants={fadeUp} className={styles.partnerLogo}>IKEA</motion.div>
              <motion.div variants={fadeUp} className={styles.partnerLogo}>VOLKSWAGEN</motion.div>
              <motion.div variants={fadeUp} className={styles.partnerLogo}>OLX</motion.div>
              <motion.div variants={fadeUp} className={styles.partnerLogo}>ŻABKA</motion.div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* Case Study Teaser - theme--default */}
      <section className={`theme--default section-padding ${styles.caseStudySection}`}>
        <div className="container">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={fadeUp}
            className={styles.sectionHeadline}
          >
            Reimagined marketplaces, B2B, and <span className={styles.textBlack}>retail ecosystems</span>
          </motion.h2>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
            className={styles.caseStudyGrid}
          >
            <motion.div variants={fadeUp} className={styles.caseStudyCardLarge}>
              <div className={styles.caseStudyImgWrapper}>
                <video autoPlay loop muted playsInline className={styles.caseStudyVideo}>
                  <source src="/case1.mp4" type="video/mp4" />
                </video>
              </div>
              <div className={styles.caseStudyContent}>
                <h3>Global Enterprise Healthcare</h3>
                <p>Scaling Core Patient Portals & Telehealth Ecosystems. We redesigned the fundamental architecture handling 50M+ daily requests.</p>
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className={styles.caseStudyCardSmall}>
              <div className={styles.caseStudyImgWrapper}>
                <video autoPlay loop muted playsInline className={styles.caseStudyVideoAlt}>
                  <source src="/case2.mp4" type="video/mp4" />
                </video>
              </div>
              <div className={styles.caseStudyContent}>
                <h3>Fintech Dashboard</h3>
                <p>High-frequency Trading Analytics with On-Demand Team Extension. Enabling real-time socket connections for financial modeling.</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Expertise Grid - theme--dimmed */}
      <section className={`theme--dimmed section-padding ${styles.expertiseSection}`}>
        <div className="container">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={fadeUp}
            className={styles.sectionHeadlineSmall}
          >
            Leverage full digital commerce expertise
          </motion.h2>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
            className={styles.expertiseGrid}
          >
            <motion.div variants={fadeUp} whileHover={{ y: -8 }} transition={{ duration: 0.2 }} className={styles.expertiseItem}>
              <div className={styles.expertiseIcon}></div>
              <h4>Technical Consulting</h4>
              <p className={styles.expertiseDesc}>We provide deep architectural reviews, scalable infrastructure blueprints, and elite engineering strategies to future-proof your enterprise tech stack.</p>
            </motion.div>
            <motion.div variants={fadeUp} whileHover={{ y: -8 }} transition={{ duration: 0.2 }} className={styles.expertiseItem}>
              <div className={styles.expertiseIcon}></div>
              <h4>Full-Stack Development</h4>
              <p className={styles.expertiseDesc}>End-to-end bespoke product engineering using modern frameworks. From React/Next.js client experiences to heavy Node.js backend services.</p>
            </motion.div>
            <motion.div variants={fadeUp} whileHover={{ y: -8 }} transition={{ duration: 0.2 }} className={styles.expertiseItem}>
              <div className={styles.expertiseIcon}></div>
              <h4>SEO Ecosystems</h4>
              <p className={styles.expertiseDesc}>Strategic technical SEO, server-side rendering optimizations, and content architectures designed explicitly to dominate global search algorithms.</p>
            </motion.div>
            <motion.div variants={fadeUp} whileHover={{ y: -8 }} transition={{ duration: 0.2 }} className={styles.expertiseItem}>
              <div className={styles.expertiseIcon}></div>
              <h4>Architecture & Scaling</h4>
              <p className={styles.expertiseDesc}>Cloud-native transitions, microservices, and distributed systems consulting to handle millions of concurrent users without structural failure.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section - theme--dark */}
      <section className={`theme--dark section-padding ${styles.ctaSection}`}>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={staggerContainer}
          className="container"
        >
          <motion.h2 variants={fadeUp} className={styles.ctaHeadline}>
            Design, build, and scale digital commerce solutions with AG Consultancies
          </motion.h2>
          <motion.div variants={fadeUp}>
            <a href="#contact" className="btn-primary">Get an estimate &rarr;</a>
          </motion.div>
        </motion.div>
      </section>

      {/* Footer - theme--dimmed / theme--default */}
      <footer className={`theme--dimmed ${styles.footer}`}>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
          className="container"
        >
          <motion.div variants={fadeUp} className={styles.footerTop}>
            <span>Our clients:</span>
            <div className={styles.footerLogosSection}>
              <div>
                <strong>OLX</strong>
                <p>21% Higher Conversion for a Top RE Marketplace</p>
              </div>
              <div>
                <strong>Delivery Hero</strong>
                <p>Scaling Core Apps for Delivery Hero</p>
              </div>
              <div>
                <strong>Vinted Go</strong>
                <p>Ecommerce Boost with On-Demand Team Extension</p>
              </div>
              <div>
                <strong>Żabka</strong>
                <p>System Architecture for Autonomous Stores</p>
              </div>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className={styles.footerMiddle}>
            <div className={styles.footerPartnerships}>
              <span>Partnerships:</span>
              <div className={styles.partnerFlex}>
                <strong>Microsoft</strong>
                <strong>AWS</strong>
                <strong>Google Cloud</strong>
              </div>
            </div>
            <div className={styles.footerRecognitions}>
              <span>Recognized by:</span>
              <div className={styles.partnerFlex}>
                <strong>Clutch 4.8/5</strong>
                <strong>Inc. 5000</strong>
                <strong>Forbes</strong>
              </div>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className={styles.footerBottom}>
            <div className={styles.footerAddress}>
              <strong>AG Consultancies S.A.</strong>
              <br /><br />
              <p>New York Office Center</p>
              <p>5th Avenue 9</p>
              <p>10001 NY, USA</p>
              <br />
              <a href="mailto:hello@agconsultancies.com" className={styles.footerEmail}>hello@agconsultancies.com</a>
            </div>

            <div className={styles.footerNewsletter}>
              <strong>Next in Commerce Newsletter</strong>
              <p>Trends & insights for commerce leaders</p>
              <button className={styles.btnNewsletter}>Subscribe &rarr;</button>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className={styles.footerLegalWrap}>
            <div className={styles.copy}>
              &copy; {new Date().getFullYear()} AG Consultancies S.A. All rights reserved.
            </div>
            <div className={styles.legalLinks}>
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of use</a>
              <a href="#">Sitemap</a>
            </div>
          </motion.div>

        </motion.div>
      </footer>
    </main>
  );
}
