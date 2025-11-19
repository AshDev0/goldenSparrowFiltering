import React from 'react'
const ForkliftsHeroSection = () => {
  return (
    <section className='forklifts-hero-section'>
      <div className='hero-background'>
        <div className="hero-container">
          <div className='hero-content'>
            <h1>
              Diesel & Electric
              <br className='desktop-break'/> Forklifts
            </h1>
            <p className='hero-subtitle'>
              From <strong>2 Ton</strong> to <strong>52 Ton</strong>
            </p>
            <p className='hero-description'>
              Reliable. Efficient. Built for every industry.
            </p>
            <button 
              onClick={() => {window.location.href="tel:+971542321797"}} 
              className='cta-button'
              aria-label="Call now to get a quote"
            >
              <span className='button-icon'>
                <img 
                  src="/images/phone_icon.png" 
                  alt="" 
                  width="20" 
                  height="20"
                />
              </span>
              <span className='button-text'>Get Quote NOW</span>
            </button>
          </div>
        </div>
      </div>
      <style jsx>{`
        /* Base Styles */
        .forklifts-hero-section {
          width: 100%;
          position: relative;
        }

        .hero-background {
          position: relative;
          width: 100%;
          height: 520px;
          background-image: url(/images/forklift_banner_yellow.png);
          background-size: cover;
          background-position: center right;
          background-repeat: no-repeat;
        }

        .hero-container {
          position: relative;
          max-width: 1280px;
          margin: 0 auto;
          height: 100%;
          display: flex;
          align-items: center;
          padding: 0 32px;
        }

        .hero-content {
          max-width: fit-content;
          padding: 24px 32px;
          border-left: 3px solid;
          border-image-source: linear-gradient(159.21deg, #FFD200 11.19%, #F7971E 101.23%);
          border-image-slice: 1;
          border-radius: 12px;
          background: linear-gradient(270deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.72) 32.31%);
        }

        .hero-content h1 {
          font-size: 58px;
          line-height: 64px;
          font-weight: 600;
          color: #000;
          margin-bottom: 16px;
          letter-spacing: 0;
        }

        .desktop-break {
          display: block;
        }

        .hero-subtitle {
          font-size: 2.25rem;
          line-height: 50px;
          font-style: italic;
          margin-bottom: 16px;
        }

        .hero-description {
          font-size: 1.5rem;
          font-weight: 500;
          line-height: 36px;
          margin-bottom: 16px;
        }

        .cta-button {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 32px;
          background-color: #000000;
          border: none;
          border-radius: 6px;
          font-size: 16px;
          cursor: pointer;
          transition: opacity 0.3s ease;
        }

        .cta-button:hover {
          opacity: 0.9;
        }

        .button-icon img {
          display: block;
          width: 20px;
          height: 20px;
          object-fit: cover;
        }

        .button-text {
          background: conic-gradient(from 167.85deg at 75.81% -16.57%, #EEBC70 -21.72deg, #E3A455 26.25deg, #FFEBC4 156.58deg, #D0A068 261.59deg, #EEBC70 338.28deg, #E3A455 386.25deg);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          font-weight: 600;
        }

        /* Extra Large Screens (1440px+) */
        @media (min-width: 1440px) {
          .hero-background {
            height: 520px;
          }

          .hero-content {
            padding: 32px 40px;
          }

          .hero-content h1 {
            font-size: 58px;
            line-height: 64px;
          }
        }

        /* Large Desktop (1200px - 1439px) */
        @media (min-width: 1200px) and (max-width: 1439px) {
          .hero-background {
            height: 520px;
          }
        }

        /* Desktop (1024px - 1199px) */
        @media (min-width: 1024px) and (max-width: 1199px) {
          .hero-background {
            height: 480px;
            background-position: center right;
          }

          .hero-content h1 {
            font-size: 52px;
            line-height: 58px;
          }

          .hero-content {
            padding: 20px 28px;
          }

          .hero-subtitle {
            font-size: 2rem;
          }
        }

        /* Tablet Landscape (768px - 1023px) */
        @media (min-width: 768px) and (max-width: 1023px) {
          .hero-background {
            height: 450px;
            background-position: center;
          }

          .hero-content h1 {
            font-size: 42px;
            line-height: 48px;
            margin-bottom: 12px;
          }

          .hero-content {
            padding: 18px 24px;
          }

          .hero-subtitle {
            font-size: 1.75rem;
            line-height: 36px;
          }

          .hero-description {
            font-size: 1.5rem;
            line-height: 32px;
          }
        }

        /* Tablet Portrait (640px - 767px) */
        @media (min-width: 640px) and (max-width: 767px) {
          .hero-background {
            height: 400px;
            background-position: center;
          }

          .hero-content h1 {
            font-size: 36px;
            line-height: 42px;
            margin-bottom: 10px;
          }

          .hero-content {
            padding: 16px 20px;
          }

          .hero-subtitle {
            font-size: 1.5rem;
            line-height: 32px;
          }

          .hero-description {
            font-size: 1.25rem;
            line-height: 28px;
          }

          .cta-button {
            padding: 8px 24px;
            font-size: 14px;
          }

          .desktop-break {
            display: none;
          }
        }

        /* Mobile Landscape (480px - 639px) */
        @media (min-width: 480px) and (max-width: 639px) {
          .hero-background {
            height: 350px;
            background-position: center;
          }

          .hero-container {
            padding: 0 16px;
          }

          .hero-content h1 {
            font-size: 28px;
            line-height: 34px;
            margin-bottom: 8px;
          }

          .hero-content {
            padding: 14px 18px;
            max-width: 100%;
          }

          .hero-subtitle {
            font-size: 1.25rem;
            line-height: 28px;
            margin-bottom: 8px;
          }

          .hero-description {
            font-size: 1.125rem;
            line-height: 24px;
            margin-bottom: 16px;
          }

          .cta-button {
            padding: 8px 20px;
            font-size: 13px;
          }

          .button-icon img {
            width: 16px;
            height: 16px;
          }

          .desktop-break {
            display: none;
          }
        }

        /* Mobile Portrait (max 479px) */
        @media (max-width: 479px) {
          .hero-background {
            height: 320px;
            background-position: center;
          }

          .hero-container {
            padding: 0 12px;
          }

          .hero-content h1 {
            font-size: 24px;
            line-height: 30px;
            margin-bottom: 6px;
          }

          .hero-content {
            padding: 12px 16px;
            max-width: 100%;
          }

          .hero-subtitle {
            font-size: 1.125rem;
            line-height: 24px;
            margin-bottom: 6px;
          }

          .hero-description {
            font-size: 1rem;
            line-height: 20px;
            margin-bottom: 14px;
          }

          .cta-button {
            padding: 6px 16px;
            font-size: 12px;
            width: 100%;
            justify-content: center;
            gap: 6px;
          }

          .button-icon img {
            width: 14px;
            height: 14px;
          }

          .desktop-break {
            display: none;
          }
        }
      `}</style>
    </section>
  )
}

export default ForkliftsHeroSection