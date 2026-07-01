import React, { useEffect, useRef } from "react";
import "./HeroSlider.css";
import { Carousel } from "bootstrap";

const HeroSlider = () => {
  const carouselRef = useRef(null);
  const carouselInstance = useRef(null); 

  useEffect(() => {
    if (carouselRef.current) {
      carouselInstance.current = new Carousel(carouselRef.current, {
        interval: 4500,
        ride: "carousel",
        pause: false,
        wrap: true,
        keyboard: true,
        touch: true,
      });

      carouselInstance.current.cycle();
    }

    return () => {
      carouselInstance.current?.dispose();
    };
  }, []);

  const slides = [
    {
      id: 1,
      src: "https://pub-82a6295c5bb34050ab05636974fc986a.r2.dev/banners/desktop/mba-banner.jpg",
      alt: "MBA Programs 2026",
      mobileSrc: "https://pub-82a6295c5bb34050ab05636974fc986a.r2.dev/banners/mobile/mba-banner-mobile.jpg",
    },
    {
      id: 2,
      src: "https://pub-82a6295c5bb34050ab05636974fc986a.r2.dev/banners/desktop/affordable.jpg",
      alt: "Affordable Fees",
    },
    {
      id: 3,
      src: "https://pub-82a6295c5bb34050ab05636974fc986a.r2.dev/banners/desktop/admission-2026.webp",
      alt: "Admission Open 2026",
    },
    {
      id: 4,
      src: "https://pub-82a6295c5bb34050ab05636974fc986a.r2.dev/banners/desktop/recognized-and-approved.webp",
      alt: "UGC-DEB Approved NAAC A++",
    },
    {
      id: 5,
      src: "https://pub-82a6295c5bb34050ab05636974fc986a.r2.dev/banners/desktop/jai-jawan-scholarship.webp",
      alt: "Jai Jawan Scholarship",
    },
    {
      id: 6,
      src: "https://pub-82a6295c5bb34050ab05636974fc986a.r2.dev/banners/desktop/14_feb_banner.webp",
      alt: "February Deadline 2026",
    },
  ];

  return (
    <section className="hero-slider">
      <div
        id="heroCarousel"
        ref={carouselRef}
        className="carousel slide carousel-fade"
        data-bs-ride="carousel"
      >
        {/* Indicators */}
        <div className="carousel-indicators custom-indicators">
          {slides.map((_, index) => (
            <button
              key={index}
              type="button"
              data-bs-target="#heroCarousel"
              data-bs-slide-to={index}
              className={index === 0 ? "active" : ""}
              aria-current={index === 0 ? "true" : "false"}
              onClick={() => {
                carouselInstance.current?.to(index);
                carouselInstance.current?.cycle();
              }}
            ></button>
          ))}
        </div>

        {/* Carousel Items */}
        <div className="carousel-inner">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`carousel-item ${index === 0 ? "active" : ""}`}
            >
              <picture>
                <source
                  media="(max-width: 768px)"
                  srcSet={slide.mobileSrc || slide.src}
                />
                <img
                  src={slide.src}
                  className="d-block w-100 hero-image"
                  alt={slide.alt}
                  loading={index === 0 ? "eager" : "lazy"}
                />
              </picture>
              
              {/* NOTE: Yahan se text overlay div completely remove kar diya gaya hai */}
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <button
          className="carousel-control-prev custom-arrow"
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide="prev"
          onClick={() => {
            carouselInstance.current?.prev();
            carouselInstance.current?.cycle();
          }}
        >
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>

        <button
          className="carousel-control-next custom-arrow"
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide="next"
          onClick={() => {
            carouselInstance.current?.next();
            carouselInstance.current?.cycle();
          }}
        >
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </section>
  );
};

export default HeroSlider;