import { useEffect, useState } from "react";
import { FaPhone, FaRegEnvelope } from "react-icons/fa";
import { GoLocation } from "react-icons/go";
import { TbHomeCheck } from "react-icons/tb";
import { FiMenu, FiX } from "react-icons/fi";
import { Link } from "react-router-dom";

function NavBar({
  scrollTo,
  realStateRef,
  whoRef,
  serviceRef,
  agentRef,
  listingRef,
  neighbourhoodRef,
  reviewRef,
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { label: "Home", ref: realStateRef },
    { label: "About", ref: whoRef },
    { label: "Services", ref: serviceRef },
    { label: "Agents", ref: agentRef },
    { label: "Blog", ref: reviewRef },
    { label: "Listing", ref: listingRef },
    { label: "Neighborhood", ref: neighbourhoodRef },
  ];

  const handleNavigation = (ref) => {
    if (typeof scrollTo === "function" && ref) {
      scrollTo(ref);
    }
    setIsMobileMenuOpen(false);
  };

  useEffect(() => {
    if (!isMobileMenuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen]);

  return (
    <header className="sticky top-0 z-50 shadow-lg">
      {/* Top Bar */}
      <div className="hidden bg-[#135e59] py-2 text-sm text-white sm:block">
        <div className="container mx-auto flex items-center justify-between px-4">
          <span className="flex items-center gap-x-2 opacity-90">
            <GoLocation aria-hidden="true" className="text-[#0ca39a]" />
            <span className="hidden md:inline">
              Addis Ababa, Churchill St. 24, 5th Floor
            </span>
          </span>

          <div className="flex items-center gap-x-6">
            <a
              href="tel:+251564789132"
              className="flex items-center gap-x-2 rounded transition duration-300 hover:text-[#0ca39a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ca39a]"
            >
              <FaPhone aria-hidden="true" className="text-[#0ca39a]" />
              <span>+251 564 789 132</span>
            </a>
            <a
              href="mailto:mikiyasnegash2@gmail.com"
              className="hidden items-center gap-x-2 rounded transition duration-300 hover:text-[#0ca39a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ca39a] lg:flex"
            >
              <FaRegEnvelope aria-hidden="true" className="text-[#0ca39a]" />
              <span>mikiyasnegash2@gmail.com</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav aria-label="Primary navigation" className="bg-white p-4">
        <div className="container relative mx-auto flex items-center justify-between px-4">
          {/* Logo */}
          <button
            type="button"
            onClick={() => handleNavigation(realStateRef)}
            className="flex cursor-pointer items-center rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ca39a] focus-visible:ring-offset-2"
          >
            <TbHomeCheck aria-hidden="true" size={30} className="text-[#0ca39a]" />
            <span className="ml-2 text-2xl font-extrabold tracking-wider text-[#1f2937]">
              MIKE
            </span>
          </button>

          {/* Navigation Links */}
          <ul
            id="primary-navigation"
            className={`${
              isMobileMenuOpen ? "flex" : "hidden"
            } absolute left-0 right-0 top-full z-50 list-none flex-col gap-y-4 bg-white px-6 py-5 shadow-lg md:static md:flex md:flex-row md:items-center md:gap-x-8 md:bg-transparent md:p-0 md:shadow-none`}
          >
            {navItems.map((item) => (
              <li key={item.label}>
                <button
                  type="button"
                  onClick={() => handleNavigation(item.ref)}
                  className="w-full cursor-pointer rounded text-left font-medium text-gray-700 transition duration-300 hover:text-[#0ca39a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ca39a] focus-visible:ring-offset-2 md:w-auto md:text-center"
                >
                  {item.label}
                </button>
              </li>
            ))}

            <li className="flex gap-5 border-t border-gray-100 pt-4 md:hidden">
              <Link
                to="/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="rounded text-sm font-semibold text-gray-600 transition duration-300 hover:text-[#0ca39a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ca39a]"
              >
                LOGIN
              </Link>
              <Link
                to="/register"
                onClick={() => setIsMobileMenuOpen(false)}
                className="rounded text-sm font-semibold text-[#0ca39a] transition duration-300 hover:text-[#098e85] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ca39a]"
              >
                REGISTER
              </Link>
            </li>
          </ul>

          {/* Action Buttons */}
          <div className="hidden items-center gap-x-4 md:flex">
            <Link
              to="/login"
              className="rounded text-sm font-semibold text-gray-600 transition duration-300 hover:text-[#0ca39a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ca39a] focus-visible:ring-offset-2"
            >
              LOGIN
            </Link>
            <Link
              to="/register"
              className="rounded-lg bg-[#0ca39a] px-4 py-2 text-sm font-semibold text-white shadow-md transition duration-300 hover:bg-[#098e85] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ca39a] focus-visible:ring-offset-2"
            >
              REGISTER
            </Link>
          </div>

          <button
            type="button"
            className="rounded p-2 text-gray-700 hover:text-[#0ca39a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ca39a] md:hidden"
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="primary-navigation"
            onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
          >
            {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </nav>
    </header>
  );
}

export default NavBar;