import React from 'react';
import styles from './Home.module.css';

const HomePage = () => {
  return (
    <div className={styles.appContainer}>

      {/* Home Page Content */}
      <div className={styles.homeContainer}>
        <div className={styles.heroSection}>
          <h1 className={styles.title}>AI-Powered Chat Assistant</h1>
          <p className={styles.subtitle}>Your intelligent companion for code, creativity, and conversation</p>
        </div>

        <div className={styles.featuresGrid}>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>💬</div>
            <h3>Natural Conversations</h3>
            <p>Engage in human-like dialogue with our advanced AI model that understands context and nuance.</p>
          </div>
          
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>👨‍💻</div>
            <h3>Code Assistance</h3>
            <p>Get help with programming concepts, debug code, and learn best practices across multiple languages.</p>
          </div>
          
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>🔒</div>
            <h3>Privacy Focused</h3>
            <p>Your conversations are secure and private. We don't store or share your personal data.</p>
          </div>
          
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>🚀</div>
            <h3>Fast & Responsive</h3>
            <p>Experience minimal latency with our optimized AI engine that delivers quick responses.</p>
          </div>
        </div>

        <div className={styles.ctaSection}>
          <h2>Ready to get started?</h2>
          <p>Select a previous conversation or create a new one to begin chatting</p>
          <button onClick={() => alert("click on new Chat")} className={styles.ctaButton}>Start New Conversation</button>
        </div>

        <div className={styles.statsSection}>
          <div className={styles.statItem}>
            <span className={styles.statNumber}>10k+</span>
            <span className={styles.statLabel}>Active Users</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statNumber}>500k+</span>
            <span className={styles.statLabel}>Messages Sent</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statNumber}>99.9%</span>
            <span className={styles.statLabel}>Uptime</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;