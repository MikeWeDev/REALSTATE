import { useState, useEffect, useRef } from "react";
import { IoArrowBack, IoArrowForward } from "react-icons/io5";
import { FaBed, FaBath } from "react-icons/fa";

const data = [
  {
    img: "/latest-property1.avif",
    id: 1,
    price: "$5,900/mo",
    badge: "Featured",
    title: "Modern Downtown Apartment",
    location: "Bole Road, Addis Ababa",
    bedrooms: 3,
    baths: 2,
  },
  {
    img: "/latest-property2.jpg",
    id: 2,
    price: "$8,450/mo",
    badge: "Luxury",
    title: "Luxury Horizon Villa",
    location: "Kazanchis, Addis Ababa",
    bedrooms: 4,
    baths: 3,
  },
  {
    img: "/latest-property3.jpeg",
    id: 3,
    price: "$4,350/mo",
    badge: "New",
    title: "Suburban Family Home",
    location: "Gulele, Addis Ababa",
    bedrooms: 3,
    baths: 2,
  },
  {
    img: "/latest-property4.jpg",
    id: 4,
    price: "$9,200/mo",
    badge: "Penthouse",
    title: "Penthouse Suite",
    location: "Meskel Square, Addis Ababa",
    bedrooms: 3,
    baths: 3,
  },
  {
    img: "/latest-property5.png",
    id: 5,
    price: "$3,600/mo",
    badge: "Cozy",
    title: "Cozy Lakefront Cottage",
    location: "Tulu Dimtu, Addis Ababa",
    bedrooms: 2,
    baths: 2,
  },
  {
    img: "/latest-property6.jpg",
    id: 6,
    price: "$6,750/mo",
    badge: "Executive",
    title: "Urban Executive Loft",
    location: "CMC, Addis Ababa",
    bedrooms: 3,
    baths: 2,
  },
];

const propertyPages = Array.from(
  { length: Math.ceil(data.length / 3) },
  (_, index) => data.slice(index * 3, index * 3 + 3),
);

function PropertyCard({ item }) {
  return (
    <article className="h-full">
      <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-xl transition duration-500 hover:-translate-y-1 hover:shadow-2xl motion-reduce:transform-none motion-reduce:transition-none">
        <div className="relative h-64 flex-shrink-0 overflow-hidden bg-gray-100">
          <img
            src={item.img}
            alt={item.title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />

          <span className="absolute left-4 top-4 rounded-xl bg-[#07452d] px-4 py-2 text-lg font-bold text-white shadow-lg">
            {item.price}
          </span>
          <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#07452d] shadow-sm">
            {item.badge}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <h3 className="mb-1 line-clamp-1 text-xl font-bold text-gray-900">
            {item.title}
          </h3>

          <p className="mb-4 line-clamp-1 text-sm text-gray-500">
            {item.location}
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-gray-100 pt-4 text-gray-600">
            <span className="flex items-center text-sm font-medium">
              <FaBed
                className="mr-2 h-4 w-4 text-[#0ca39a]"
                aria-hidden="true"
              />
              {item.bedrooms} {item.bedrooms === 1 ? "Bedroom" : "Bedrooms"}
            </span>

            <span className="flex items-center text-sm font-medium">
              <FaBath
                className="mr-2 h-4 w-4 text-[#0ca39a]"
                aria-hidden="true"
              />
              {item.baths} {item.baths === 1 ? "Bath" : "Baths"}
            </span>
          </div>

          <a
            href="#contact"
            className="mt-auto inline-flex w-full items-center justify-center rounded-full border border-[#0ca39a]/20 bg-[#ecfdfb] px-4 py-2.5 text-sm font-semibold text-[#07452d] transition duration-300 hover:border-[#0ca39a] hover:bg-[#dffaf6] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0ca39a]/20 motion-reduce:transition-none"
          >
            Schedule a Visit
          </a>
        </div>
      </div>
    </article>
  );
}

function Latest() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const touchStartX = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const desktopQuery = window.matchMedia("(min-width: 768px)");

    const handleBreakpointChange = (event) => {
      if (event.matches) {
        setCurrentPage(Math.floor(currentIndex / 3));
      } else {
        setCurrentIndex(currentPage * 3);
      }
    };

    desktopQuery.addEventListener("change", handleBreakpointChange);
    return () => {
      desktopQuery.removeEventListener("change", handleBreakpointChange);
    };
  }, [currentIndex, currentPage]);

  const isDesktopViewport = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(min-width: 768px)").matches;

  const nextSlide = () => {
    if (isDesktopViewport()) {
      setCurrentPage((prev) => (prev + 1) % propertyPages.length);
    } else {
      setCurrentIndex((prev) => (prev + 1) % data.length);
    }
  };

  const prevSlide = () => {
    if (isDesktopViewport()) {
      setCurrentPage(
        (prev) => (prev - 1 + propertyPages.length) % propertyPages.length,
      );
    } else {
      setCurrentIndex((prev) => (prev - 1 + data.length) % data.length);
    }
  };

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - event.changedTouches[0].clientX;
    if (diff > 50) {
      nextSlide();
    } else if (diff < -50) {
      prevSlide();
    }
    touchStartX.current = null;
  };

  return (
    <section
      aria-labelledby="latest-listings-heading"
      className="container mx-auto px-4 py-20"
    >
      <div className="mb-16 flex flex-col justify-between gap-6 px-4 md:flex-row md:items-end md:px-0">
        <div className="max-w-xl">
          <p className="mb-2 text-lg font-bold uppercase tracking-wider text-[#0ca39a]">
            CHECKOUT OUR NEW
          </p>

          <h2
            id="latest-listings-heading"
            className="text-4xl font-extrabold leading-tight text-gray-900 md:text-5xl"
          >
            Latest <span className="text-[#07452d]">Listing Property</span>
          </h2>

          <p className="mt-4 text-gray-500">
            Explore our newest selected listings crafted to provide exceptional
            living standard and location quality.
          </p>
        </div>

        <div className="hidden flex-shrink-0 space-x-4 md:flex">
          <button
            type="button"
            onClick={prevSlide}
            className="rounded-full border-2 border-[#0ca39a] p-3 text-[#0ca39a] shadow-md transition duration-300 hover:bg-[#0ca39a] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ca39a] motion-reduce:transition-none"
            aria-label="Previous property group"
          >
            <IoArrowBack className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={nextSlide}
            className="rounded-full border-2 border-[#0ca39a] p-3 text-[#0ca39a] shadow-md transition duration-300 hover:bg-[#0ca39a] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ca39a] motion-reduce:transition-none"
            aria-label="Next property group"
          >
            <IoArrowForward className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        className="relative overflow-hidden px-2"
        role="region"
        aria-roledescription="carousel"
        aria-label="Latest properties"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Mobile Carousel */}
        <div
          className="flex transition-transform duration-500 ease-in-out motion-reduce:transition-none md:hidden"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          aria-live="polite"
        >
          {data.map((item) => (
            <div key={item.id} className="w-full flex-shrink-0">
              <PropertyCard item={item} />
            </div>
          ))}
        </div>

        {/* Desktop Carousel */}
        <div
          className="hidden transition-transform duration-500 ease-in-out motion-reduce:transition-none md:flex"
          style={{ transform: `translateX(-${currentPage * 100}%)` }}
          aria-live="polite"
        >
          {propertyPages.map((page, index) => (
            <div
              key={page[0].id}
              className="grid w-full flex-shrink-0 grid-cols-3 gap-6"
              aria-label={`Property group ${index + 1} of ${propertyPages.length}`}
            >
              {page.map((item) => (
                <PropertyCard key={item.id} item={item} />
              ))}
            </div>
          ))}
        </div>

        {/* Mobile Prev/Next Buttons */}
        <div className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 items-center justify-between px-4 md:hidden">
          <button
            type="button"
            onClick={prevSlide}
            className="pointer-events-auto rounded-full border border-gray-200 bg-white/85 p-3 text-[#07452d] shadow-lg backdrop-blur-md transition duration-300 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ca39a] motion-reduce:transition-none"
            aria-label="Previous property"
          >
            <IoArrowBack className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={nextSlide}
            className="pointer-events-auto rounded-full border border-gray-200 bg-white/85 p-3 text-[#07452d] shadow-lg backdrop-blur-md transition duration-300 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ca39a] motion-reduce:transition-none"
            aria-label="Next property"
          >
            <IoArrowForward className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Mobile Dots */}
        <div className="mt-6 flex justify-center gap-2 md:hidden">
          {data.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setCurrentIndex(index)}
              aria-label={`Show property ${index + 1}`}
              aria-current={index === currentIndex ? "true" : undefined}
              className={`h-2 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ca39a] motion-reduce:transition-none ${
                index === currentIndex
                  ? "w-6 bg-[#0ca39a]"
                  : "w-2 bg-gray-300 hover:bg-[#0ca39a]"
              }`}
            />
          ))}
        </div>

        {/* Desktop Pagination Dots */}
        <div className="mt-8 hidden justify-center gap-2 md:flex">
          {propertyPages.map((page, index) => (
            <button
              key={page[0].id}
              type="button"
              onClick={() => setCurrentPage(index)}
              aria-label={`Show property group ${index + 1}`}
              aria-current={index === currentPage ? "true" : undefined}
              className={`h-2.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ca39a] motion-reduce:transition-none ${
                index === currentPage
                  ? "w-8 bg-[#0ca39a]"
                  : "w-2.5 bg-gray-300 hover:bg-[#0ca39a]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Latest;