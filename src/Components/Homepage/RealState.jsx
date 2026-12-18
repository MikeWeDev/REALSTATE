import { useState, useEffect, useCallback } from "react";
import {
  FaBuilding,
  FaCity,
  FaRegHandshake,
  FaTree,
  FaHome,
} from "react-icons/fa";

// Image slider data
const data = [
  { img: "/home1.jpg", id: 1, alt: "Modern residential home exterior with landscaped yard" },
  { img: "/home2.jpg", id: 2, alt: "Contemporary luxury apartment living space" },
  { img: "/home3.avif", id: 3, alt: "Bright open-concept family house" },
  { img: "/home4.jpg", id: 4, alt: "Architectural villa with outdoor patio" },
];

// Stats data
const STATS_DATA = [
  { value: "320+", label: "Homes sold" },
  { value: "4.9/5", label: "Client rating" },
  { value: "20+", label: "Prime locations" },
];

// Logo data
const defaultLogoData = [
  { text: "GreenScape Realty", color: "text-green-600", Icon: FaTree },
  { text: "Apex Property Group", color: "text-blue-700", Icon: FaBuilding },
  { text: "Urban Horizons", color: "text-indigo-600", Icon: FaCity },
  { text: "TrustEstate Partners", color: "text-red-500", Icon: FaRegHandshake },
  { text: "Modern Home Finders", color: "text-yellow-600", Icon: FaHome },
];

const logoData = [...defaultLogoData, ...defaultLogoData];

const LogoIcon = ({ Icon, colorClass }) => (
  <Icon className={`mr-2 h-8 w-8 ${colorClass}`} aria-hidden="true" />
);

const ArrowBack = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2.5}
    stroke="currentColor"
    className="h-6 w-6"
    aria-hidden="true"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
    />
  </svg>
);

const ArrowForward = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2.5}
    stroke="currentColor"
    className="h-6 w-6"
    aria-hidden="true"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
    />
  </svg>
);

const RealState = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isManuallyPaused, setIsManuallyPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isPageVisible, setIsPageVisible] = useState(() =>
    typeof document !== "undefined"
      ? document.visibilityState === "visible"
      : true
  );

  // Detect reduced-motion preference
  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => {
      setPrefersReducedMotion(mediaQuery.matches);
    };

    updateMotionPreference();
    mediaQuery.addEventListener("change", updateMotionPreference);

    return () => {
      mediaQuery.removeEventListener("change", updateMotionPreference);
    };
  }, []);

  // Track whether the browser tab is visible
  useEffect(() => {
    if (typeof document === "undefined") return undefined;

    const handleVisibilityChange = () => {
      setIsPageVisible(document.visibilityState === "visible");
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) =>
      prevIndex === data.length - 1 ? 0 : prevIndex + 1
    );
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? data.length - 1 : prevIndex - 1
    );
  }, []);

  const handleCarouselKeyDown = (event) => {
    if (event.key === "ArrowLeft") {
      prevSlide();
    } else if (event.key === "ArrowRight") {
      nextSlide();
    }
  };

  // Pause autoplay when hovered, focused, manually paused, reduced motion is preferred, or tab is hidden
  useEffect(() => {
    if (isPaused || isManuallyPaused || prefersReducedMotion || !isPageVisible) {
      return undefined;
    }

    const interval = setInterval(nextSlide, 4000);
    return () => clearInterval(interval);
  }, [isPaused, isManuallyPaused, prefersReducedMotion, isPageVisible, nextSlide]);

  return (
    <section
      aria-labelledby="hero-heading"
      className="min-h-screen bg-gray-50 font-sans"
    >
      <div className="container mx-auto px-4 pb-24 pt-16">
        <div className="flex flex-col items-center justify-between gap-12 lg:flex-row">
          {/* Hero Copy */}
          <div className="w-full p-4 lg:w-1/2">
            <p className="mb-2 text-lg font-semibold uppercase tracking-widest text-[#0ca39a]">
              REAL ESTATE
            </p>

            <h1
              id="hero-heading"
              className="mb-6 text-5xl font-extrabold leading-tight text-gray-900 md:text-7xl"
            >
              Find Your Perfect{" "}
              <span className="text-[#0ca39a]">Home</span>
            </h1>

            <p className="mb-10 max-w-lg text-lg text-gray-500">
              Explore carefully selected homes and find a property that fits
              your lifestyle, budget, and next chapter.
            </p>

            <div className="mb-8 flex flex-wrap items-center gap-4">
              <a
                href="#listings"
                className="inline-block transform rounded-full bg-[#0ca39a] px-8 py-3 text-lg font-bold text-white shadow-lg shadow-[#0ca39a]/50 transition duration-300 hover:scale-[1.02] hover:bg-[#098e85] hover:shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0ca39a]/40 motion-reduce:transform-none motion-reduce:transition-none"
              >
                Explore Listings
              </a>
              <a
                href="#contact"
                className="inline-block rounded-full border border-[#0ca39a]/20 bg-white px-6 py-3 text-lg font-semibold text-[#07452d] shadow-sm transition duration-300 hover:bg-[#eafaf8] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0ca39a]/20 motion-reduce:transition-none"
              >
                Talk to an Agent
              </a>
            </div>

            <div className="grid max-w-lg grid-cols-3 gap-4">
              {STATS_DATA.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm"
                >
                  <div className="text-2xl font-extrabold text-[#07452d]">
                    {item.value}
                  </div>
                  <div className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-gray-500">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Carousel */}
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Featured property showcase"
            tabIndex={0}
            className="relative aspect-video w-full overflow-hidden rounded-2xl shadow-2xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0ca39a]/40 lg:w-1/2"
            onKeyDown={handleCarouselKeyDown}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setIsPaused(false);
              }
            }}
          >
            <div
              className={`flex h-full ${
                prefersReducedMotion
                  ? ""
                  : "transition-transform duration-700 ease-in-out"
              }`}
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {data.map((item, index) => (
                <img
                  key={item.id}
                  className="h-full w-full flex-shrink-0 bg-gray-100 object-cover"
                  src={item.img}
                  alt={item.alt}
                  loading={index === 0 ? "eager" : "lazy"}
                />
              ))}
            </div>

            <div className="absolute inset-y-0 left-0 flex items-center p-4">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous property image"
                className="rounded-full bg-white/30 p-3 text-white shadow-lg backdrop-blur-sm transition duration-300 hover:bg-white/80 hover:text-[#0ca39a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ca39a] motion-reduce:transition-none"
              >
                <ArrowBack />
              </button>
            </div>

            <div className="absolute inset-y-0 right-0 flex items-center p-4">
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next property image"
                className="rounded-full bg-white/30 p-3 text-white shadow-lg backdrop-blur-sm transition duration-300 hover:bg-white/80 hover:text-[#0ca39a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ca39a] motion-reduce:transition-none"
              >
                <ArrowForward />
              </button>
            </div>

            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2">
              {data.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCurrentIndex(index)}
                  aria-label={`Go to property image ${index + 1}`}
                  aria-current={index === currentIndex ? "true" : undefined}
                  className={`h-2 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ca39a] motion-reduce:transition-none ${
                    index === currentIndex
                      ? "w-6 bg-[#0ca39a]"
                      : "w-2 bg-white/70 hover:bg-white"
                  }`}
                />
              ))}

              <button
                type="button"
                onClick={() => setIsManuallyPaused((prev) => !prev)}
                aria-label={
                  isManuallyPaused
                    ? "Resume slideshow autoplay"
                    : "Pause slideshow autoplay"
                }
                className="ml-2 rounded-full bg-black/40 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-sm transition duration-200 hover:bg-black/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ca39a] motion-reduce:transition-none"
              >
                {isManuallyPaused ? "Play" : "Pause"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Partner Logos Marquee */}
      <div
        className="overflow-hidden border-b border-t border-gray-100 bg-white py-6"
        aria-label="Featured real estate brands"
      >
        <div className="logo-scroll-container flex w-fit">
          {logoData.map((logo, index) => (
            <div
              key={`${logo.text}-${index}`}
              className="mx-8 my-2 flex flex-shrink-0 items-center"
              aria-hidden={index >= defaultLogoData.length ? "true" : undefined}
            >
              <LogoIcon Icon={logo.Icon} colorClass={logo.color} />
              <span className="text-xl font-bold text-gray-700 transition duration-300">
                {logo.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RealState;