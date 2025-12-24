import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <main style={styles.viewPort}>
      <div style={styles.centeringContainer}>

        <h1 style={styles.mainTitle}>
          Apricity <span style={styles.goldItalic}>Santa</span>
        </h1>

        <div style={styles.minimalDivider}></div>

        <p style={styles.description}>
          A Gift of Words to Light up Hearts
        </p>

        <Link to="/collections" className="btn primary" style={styles.cta}>
          Explore The 
        </Link>
      </div>

      {/* SOCIAL MEDIA BAR */}
      <div style={styles.socialBar}>
        <a href="https://instagram.com/studentmitra" target="_blank" rel="noreferrer" style={styles.socialIcon}>
          <i className="fab fa-instagram"></i>
        </a>

        <a href="https://www.facebook.com/TeamStudentmitra/" target="_blank" rel="noreferrer" style={styles.socialIcon}>
          <i className="fab fa-facebook-f"></i>
        </a>

        <a href="https://x.com/_studentmitra" target="_blank" rel="noreferrer" style={styles.socialIcon}>
          <i className="fab fa-x-twitter"></i>
        </a>

        <a href="https://t.me/joinchat/Oo81VRf8P_wGxhM-pDFcmw" target="_blank" rel="noreferrer" style={styles.socialIcon}>
          <i className="fab fa-telegram-plane"></i>
        </a>

        <a href="https://youtube.com/@rgukt_studentmitra" target="_blank" rel="noreferrer" style={styles.socialIcon}>
          <i className="fab fa-youtube"></i>
        </a>

        <a href="https://www.linkedin.com/company/studentmitra-rguktnuzvid/" target="_blank" rel="noreferrer" style={styles.socialIcon}>
          <i className="fab fa-linkedin-in"></i>
        </a>

        <a href="https://www.threads.net/@studentmitra" target="_blank" rel="noreferrer" style={styles.socialIcon}>
          <i className="fab fa-threads"></i>
        </a>
      </div>

      {/* Elegant minimalist scroll line */}
      <div style={styles.scrollLine}></div>
    </main>
  );
};

const styles = {
  viewPort: {
    height: 'calc(100vh - 80px)',
    width: '100vw',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
  },

  centeringContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    padding: '0 20px',
    maxWidth: '1000px',
    zIndex: 2,
  },

  mainTitle: {
    fontSize: 'clamp(3rem, 12vw, 8rem)',
    fontFamily: '"Playfair Display", serif',
    fontWeight: '700',
    lineHeight: '1',
    margin: 0,
    color: '#ffffff',
  },

  goldItalic: {
    fontStyle: 'italic',
    color: '#f9e498',
    fontWeight: '400',
  },

  minimalDivider: {
    width: '100px',
    height: '1px',
    background: 'linear-gradient(90deg, transparent, #c5a059, transparent)',
    margin: '3rem 0',
  },

  description: {
    fontSize: 'clamp(1rem, 2.5vw, 1.25rem)',
    fontWeight: '300',
    lineHeight: '1.8',
    color: '#fdfaf5',
    maxWidth: '650px',
    margin: '0 0 4rem 0',
    opacity: 0.8,
    letterSpacing: '0.5px',
  },

  cta: {
    padding: '20px 50px',
    fontSize: '0.8rem',
    letterSpacing: '4px',
    backgroundColor: 'transparent',
    border: '1px solid #c5a059',
    color: '#c5a059',
    textDecoration: 'none',
    transition: 'all 0.3s ease',
  },

  /* 🌐 SOCIAL MEDIA BAR */
  socialBar: {
    position: 'absolute',
    bottom: '40px',
    display: 'flex',
    gap: '18px',
    opacity: 0.7,
  },

  socialIcon: {
    color: "white",
    fontSize: '1rem',
    transition: 'transform 0.3s ease, opacity 0.3s ease',
    textDecoration: 'none',
  },

  scrollLine: {
    position: 'absolute',
    bottom: '0',
    width: '1px',
    height: '80px',
    background: 'linear-gradient(to bottom, transparent, #c5a059)',
  }
};

export default Home;
