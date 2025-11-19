import React, { useRef, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { EffectFade, Autoplay, Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/effect-fade'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const ForkliftsNewHeroCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef(null);

  const slides = [
    {
      id: 1,
      backgroundImage: '/images/bulldozer/bulldozer_slide_1.webp',
      title: 'HW 16D - Bulldozers That Mean Business',
      subtitle: 'Engineered for strength, speed, and results.',
      badge: null
    },
    {
      id: 2,
      backgroundImage: '/images/bulldozer/bulldozer_slide_2.webp',
      title: 'HW 22D Bulldozers Your Trustworthy Groundwork Partner.',
      titleHighlight: { word: 'Your', position: 2 },
      subtitle: 'Engineered for strength, speed, and results.',
      badge: null
    },
    {
      id: 3,
      backgroundImage: '/images/bulldozer/bulldozer_slide_3.webp',
      title: 'HW32D Dozer. Pure Power.',
      subtitle: 'Golden Sparrow handpicks machines that last',
      badge: 'New!'
    }
  ];

  const handleSlideChange = (swiper) => {
    setActiveIndex(swiper.activeIndex);
  };

  return (
    <>
      <div className="carousel-container">
        <Swiper
          ref={swiperRef}
          modules={[EffectFade, Autoplay, Navigation, Pagination]}
          effect="fade"
          fadeEffect={{
            crossFade: true
          }}
          speed={800}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true
          }}
          navigation={{
            nextEl: '.custom-next',
            prevEl: '.custom-prev',
          }}
          pagination={{
            el: '.custom-pagination',
            clickable: true,
            bulletClass: 'custom-bullet',
            bulletActiveClass: 'custom-bullet-active'
          }}
          onSlideChange={handleSlideChange}
          className="hero-swiper"
          spaceBetween={0}
          slidesPerView={1}
        >
          {slides.map((slide, index) => (
            <SwiperSlide key={slide.id}>
              <div className={`carousel-slide ${activeIndex === index ? 'active' : ''}`}>
                <div
                  className="slide-bg"
                  style={{backgroundImage: `url(${slide.backgroundImage})`}}
                ></div>
                <div className="slide-content">
                  <div className="text-content">
                    {slide.badge && <div className="badge">{slide.badge}</div>}
                    <div className="title">
                      {slide.titleHighlight ? (
                        slide.title.split(' ').map((word, i) => (
                          <span key={i} className={slide.titleHighlight.position === i ? 'highlight' : ''}>
                            {word}{' '}
                          </span>
                        ))
                      ) : (
                        slide.title
                      )}
                    </div>
                    <div className="subtitle">{slide.subtitle}</div>
                    <button
                      onClick={() => { window.location.href = "tel:+971542321797" }}
                      className="cta-button"
                    >
                      <span><img src='/images/phone_icon.png' alt="Phone" /></span>
                      <span>Get Quote NOW</span>
                    </button>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="nav-arrow custom-prev"></div>
        <div className="nav-arrow custom-next"></div>
        <div className="custom-pagination"></div>
      </div>
        <style jsx>{`
          .carousel-container {
            position: relative;
            width: 100%;
            height: 520px;
            overflow: hidden;
            background: #fff;
          }

          .hero-swiper {
            width: 100%;
            height: 100%;
          }

          .hero-swiper .swiper-slide {
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .carousel-slide {
            position: relative;
            width: 100%;
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: flex-start;
          }

          .slide-bg {
            position: absolute;
            width: 100%;
            height: 100%;
            background-size: cover;
            background-position: center;
          }

          .slide-content {
            position: relative;
            height: 100%;
            width: calc(1280px - 64px);
            margin: 0 auto;
            padding: 0 32px;
            display: flex;
            align-items: center;
            justify-content: flex-start;
            overflow: hidden;
          }

          .text-content {
            position: absolute;
            left: 0px;
            top: 50%;
            transform: translateY(-50%);
            max-width: 619px;
            height: auto;
            padding: 30px;
            z-index: 5;
            border-left: 4px solid #FFD200;
            // background-image: linear-gradient(#fff, #fff), linear-gradient(159.21deg, #FFD200 11.19%, #F7971E 101.23%);
            // background-origin: border-box;
            // background-clip: padding-box, border-box;
            border-radius: 8px;
          }

          .title {
            font-size: clamp(32px, 5vw, 44px);
            font-weight: 600;
            color: #000;
            line-height: 110%;
            letter-spacing: -0.5px;
            margin-bottom: 8px;
            opacity: 0;
            transform: translateX(-80px);
            transition: all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            will-change: transform, opacity;
          }

          .title .highlight {
            font-weight: 400;
            position: relative;
          }

          .active .title {
            opacity: 1;
            transform: translateX(0);
            transition-delay: 0.3s;
          }

          .subtitle {
            font-size: clamp(18px, 3vw, 24px);
            font-weight: 500;
            color: #333;
            line-height: 140%;
            letter-spacing: -0.2px;
            margin-bottom: 32px;
            opacity: 0;
            transform: translateX(-60px);
            transition: all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            will-change: transform, opacity;
          }

          .active .subtitle {
            opacity: 1;
            transform: translateX(0);
            transition-delay: 0.5s;
          }

          .cta-button {
            display: inline-flex;
            justify-content: center;
            align-items: center;
            gap: 10px;
            padding: clamp(12px, 2vw, 16px) clamp(24px, 4vw, 32px);
            border: 2px solid transparent;
            background-image: linear-gradient(#000, #000), conic-gradient(from 167.85deg at 75.81% -16.57%, #EEBC70 -21.72deg, #E3A455 26.25deg, #FFEBC4 156.58deg, #D0A068 261.59deg, #EEBC70 338.28deg, #E3A455 386.25deg);
            background-origin: border-box;
            background-clip: padding-box, border-box;
            font-size: clamp(18px, 2.5vw, 22px);
            line-height: 1.2;
            font-weight: 600;
            border-radius: 8px;
            opacity: 0;
            transform: translateX(-40px);
            transition: all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            cursor: pointer;
            will-change: transform, opacity;
          }

          .cta-button:hover {
            transform: translateY(-2px) scale(1.02);
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
          }

          .cta-button span{
            background: conic-gradient(from 167.85deg at 75.81% -16.57%, #EEBC70 -21.72deg, #E3A455 26.25deg, #FFEBC4 156.58deg, #D0A068 261.59deg, #EEBC70 338.28deg, #E3A455 386.25deg);
            background-clip: text;
            color: transparent;
            -webkit-text-fill-color: transparent;
          }

          .cta-button span img {
            width: clamp(18px, 2vw, 22px);
            height: clamp(18px, 2vw, 22px);
            filter: brightness(0) saturate(100%) invert(73%) sepia(44%) saturate(2619%) hue-rotate(346deg) brightness(102%) contrast(97%);
          }

          .active .cta-button {
            opacity: 1;
            transform: translateX(0);
            transition-delay: 0.7s;
          }

          .badge {
            border: 3px solid transparent;
            background-image: linear-gradient(#fff, #fff), linear-gradient(159.21deg, #FFD200 11.19%, #F7971E 101.23%);
            background-origin: border-box;
            background-clip: padding-box, border-box;
            border-radius: 12px;
            color: #000;
            font-size: clamp(16px, 2vw, 20px);
            font-weight: 700;
            padding: 8px 16px;
            display: inline-block;
            margin-bottom: 16px;
            opacity: 0;
            transform: translateX(-50px);
            transition: all 1s cubic-bezier(0.68, -0.55, 0.265, 1.55);
            will-change: transform, opacity;
          }

          .active .badge {
            opacity: 1;
            transform: translateX(0);
            transition-delay: 0.2s;
          }

          .nav-arrow {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            width: clamp(45px, 6vw, 55px);
            height: clamp(45px, 6vw, 55px);
            background: rgba(255, 255, 255, 0.15);
            backdrop-filter: blur(10px);
            border: 2px solid rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            cursor: pointer;
            z-index: 10;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            opacity: 0.8;
          }

          .nav-arrow:hover {
            background: rgba(255, 255, 255, 0.25);
            border-color: rgba(255, 255, 255, 0.5);
            transform: translateY(-50%) scale(1.1);
            opacity: 1;
          }

          .nav-arrow.custom-prev {
            left: clamp(15px, 3vw, 25px);
          }

          .nav-arrow.custom-next {
            right: clamp(15px, 3vw, 25px);
          }

          .nav-arrow::before {
            content: '';
            width: clamp(10px, 1.5vw, 14px);
            height: clamp(10px, 1.5vw, 14px);
            border-top: 3px solid rgba(255, 255, 255, 0.9);
            border-right: 3px solid rgba(255, 255, 255, 0.9);
            transition: all 0.3s ease;
          }

          .nav-arrow.custom-prev::before {
            transform: rotate(-135deg);
            margin-left: 3px;
          }

          .nav-arrow.custom-next::before {
            transform: rotate(45deg);
            margin-right: 3px;
          }

          .custom-pagination {
            position: absolute;
            bottom: clamp(25px, 4vw, 35px);
            left: 50%;
            transform: translateX(-50%);
            display: flex;
            gap: clamp(10px, 2vw, 15px);
            z-index: 100;
          }

          .custom-pagination .custom-bullet {
            width: clamp(10px, 1.5vw, 14px);
            height: clamp(10px, 1.5vw, 14px);
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.4);
            cursor: pointer;
            transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            position: relative;
            overflow: hidden;
          }

          .custom-pagination .custom-bullet::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(45deg, #FFD200, #F7971E);
            border-radius: 50%;
            transform: scale(0);
            transition: transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          }

          .custom-pagination .custom-bullet-active {
            background: transparent;
            transform: scale(1.2);
          }

          .custom-pagination .custom-bullet-active::before {
            transform: scale(1);
          }

          .custom-pagination .custom-bullet:hover {
            background: rgba(255, 255, 255, 0.7);
            transform: scale(1.1);
          }

          @media (max-width: 1024px) {
            .slide-content {
              width: 100%;
              padding: 0 clamp(20px, 4vw, 40px);
            }

            .text-content {
              max-width: 90%;
              padding: clamp(20px, 4vw, 30px);
            }
          }

          @media (max-width: 768px) {
            .carousel-container {
              height: clamp(400px, 60vw, 480px);
            }

            .text-content {
              position: relative;
              left: 0;
              top: auto;
              transform: none;
              max-width: 100%;
              margin-top: auto;
              margin-bottom: clamp(30px, 8vw, 50px);
            }

            .slide-content {
              align-items: flex-end;
              padding: 0 20px;
            }

            .nav-arrow {
              width: 40px;
              height: 40px;
            }

            .nav-arrow.custom-prev {
              left: 15px;
            }

            .nav-arrow.custom-next {
              right: 15px;
            }
          }

          @media (max-width: 480px) {
            .carousel-container {
              height: clamp(350px, 70vw, 420px);
            }

            .text-content {
              padding: 15px 20px 20px;
              margin-bottom: 20px;
            }

            .custom-pagination {
              bottom: 20px;
            }

            .nav-arrow {
              width: 35px;
              height: 35px;
            }

            .nav-arrow.custom-prev {
              left: 10px;
            }

            .nav-arrow.custom-next {
              right: 10px;
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .carousel-slide,
            .title,
            .subtitle,
            .cta-button,
            .badge,
            .nav-arrow,
            .custom-bullet {
              transition: none !important;
              transform: none !important;
              animation: none !important;
            }

            .active .title,
            .active .subtitle,
            .active .cta-button,
            .active .badge {
              opacity: 1;
              transform: none;
            }
          }
        `}</style>
    </>
  )
}

export default ForkliftsNewHeroCarousel