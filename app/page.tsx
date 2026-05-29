import styles from './page.module.css'

export default function Home() {
  return (
    <main className={styles.main}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.logo}>HANDLED</div>
      </header>

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.title}>Your home, handled.</h1>
          <p className={styles.subtitle}>
            Home ownership is complex. We make it simple.
          </p>
          <p className={styles.description}>
            Track maintenance schedules, manage appliances, organize receipts, and never miss an important repair again.
          </p>
          <div className={styles.cta}>
            <a
              href="https://apps.apple.com/app/handled/id6739240923"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ctaButton}
            >
              <svg className={styles.appStoreIcon} viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.05 13.5c-.91 0-1.82.55-2.36 1.75.91.65 1.82 1.3 2.73 1.95.91-.65 1.82-1.3 2.73-1.95-.54-1.2-1.45-1.75-2.36-1.75z"/>
                <path d="M6 4.5h12c1.1 0 2 .9 2 2v11c0 1.1-.9 2-2 2H6c-1.1 0-2-.9-2-2v-11c0-1.1.9-2 2-2z"/>
              </svg>
              Download on App Store
            </a>
            <p className={styles.androidNote}>Android coming soon</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className={styles.features}>
        <div className={styles.featuresGrid}>
          <div className={styles.feature}>
            <div className={styles.featureIcon}>📋</div>
            <h3>Track Everything</h3>
            <p>Log maintenance, repairs, and service records in one place.</p>
          </div>
          <div className={styles.feature}>
            <div className={styles.featureIcon}>🔧</div>
            <h3>Manage Appliances</h3>
            <p>Keep details on every appliance—manuals, warranty info, and more.</p>
          </div>
          <div className={styles.feature}>
            <div className={styles.featureIcon}>🔔</div>
            <h3>Never Forget</h3>
            <p>Get reminders for routine maintenance before problems happen.</p>
          </div>
          <div className={styles.feature}>
            <div className={styles.featureIcon}>💰</div>
            <h3>Smart Recommendations</h3>
            <p>Discover products and services tailored to your home.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <p>&copy; 2026 Handled. All rights reserved.</p>
          <nav className={styles.footerNav}>
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms of Service</a>
          </nav>
        </div>
      </footer>
    </main>
  )
}
