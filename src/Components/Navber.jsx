import React, { useEffect, useState } from "react";
import { MdKeyboardArrowDown } from "react-icons/md";
import { NavLink, Link } from "react-router-dom";

const Nav = () => {
  const [scrollPosition, setScrollPosition] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  // handeling the sticky navber animation
  useEffect(() => {
    const handelScrolling = () => {
      const currentScrollState = window.scrollY;
      if (currentScrollState > scrollPosition && currentScrollState > 50) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      setScrollPosition(currentScrollState);
    };
    window.addEventListener("scroll", handelScrolling);
    return () => {
      window.removeEventListener("scroll", handelScrolling);
    };
  });

  const navlinks = (
    <>
      <li>
        <NavLink aria-label="Go to SCHEDULE SOLUTIONS home page">Home</NavLink>
      </li>
      <li>
        <NavLink
          to="/about_us"
          aria-label="Read more about SCHEDULE SOLUTIONS BPO services"
        >
          About Us
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/how_we_deliver_excellence"
          aria-label="Read more about SCHEDULE SOLUTIONS deliver services"
        >
          How We Deliver Excellence
        </NavLink>
      </li>

      <li>
        <div className="dropdown cursor-pointer flex dropdown-bottom dropdown-center">
        <div
          tabIndex={0}
          role="button"
          className=" flex justify-center items-center gap-1"
          aria-label="View SCHEDULE SOLUTIONS services"
        >
          <h2>Frameworks</h2> <MdKeyboardArrowDown className="text-xl" />
        </div>
        <ul
          tabIndex="-1"
          className="dropdown-content menu bg-SkyBlueLight text-zinc-900 rounded-box z-1 w-52 p-2 shadow-sm"
        >
          <li>
            <NavLink
              to="/customer_support"
              aria-label="Learn about customer support services"
            >
               Customer Support
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/back_office_support"
              aria-label="Learn about back office support services"
            >
              Back Office Support
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/telemarketing_sales"
              aria-label="Learn about telemarketing solutions"
            >
              Telemarketing Services
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/virtual_assistant"
              aria-label="Learn about virtual assistant services"
            >
              Virtual Assistance{" "}
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/digital_marketing_support"
              aria-label="Learn about digital_marketing_support"
            >
              Digital Marketing Support{" "}
            </NavLink>
          </li>
        </ul>
      </div>
      </li>
      <li>
        <NavLink
          to="/life_With_Us"
          aria-label="Read more about SCHEDULE SOLUTIONS BPO services"
        >
          Life with us
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/career"
          aria-label="Read more about SCHEDULE SOLUTIONS life services"
        >
          Career
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/blog"
          aria-label="Read more about SCHEDULE SOLUTIONS blog"
        >
          Blog
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/contact_us"
          aria-label="Read more about SCHEDULE SOLUTIONS contact"
        >
          Contact Us
        </NavLink>
      </li>
    </>
  );

  return (
    <div
      className={`navbar fixed z-50 bg-BlueDark duration-500 top-0 md:px-[7vw] py-5  ${
        isVisible
          ? "translate-y-0 border-b-[1px] border-zinc-600"
          : "-translate-y-full "
      } ${scrollPosition > 50 ? " border-0 backdrop-blur-xl" : "border-0"}`}
    >
      {/* Left: Title */}
      <div className="navbar-start  w-fit ">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h26M4 12h8m-8 6h26"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-white rounded-xl mt-3 w-56 p-2 shadow-lg "
          >
            {navlinks}
          </ul>
        </div>

        <Link
          to="/"
          className=" flex  gap-2 items-center tracking-widest font-moglan text-[#d2a679]"
        >
          <img
            src="/favicon.png"
            alt="Life at SCHEDULE SOLUTIONS office – innovative tech company in Bangladesh"
            className="w-14"
          />
          <div className="leadin">
            {/* <h2 className="text-2xl font-ibm leading-6 text-white uppercase tracking-tight font-black">
              Schedule
            </h2>
            <h2 className="text-sm font-ibm font-bold text-sky-300 uppercase">
              Solutions
            </h2> */}
            <img src="/logo1.png"  className="w-45" alt="Life at SCHEDULE SOLUTIONS office – innovative tech company in Bangladesh" />
          </div>
        </Link>
      </div>

      <div className="navbar-end w-full hidden lg:flex ">
        <ul className="menu menu-horizontal px-1 text-white text-lg font-urbanist  gap-2">
          {navlinks}
        </ul>
      </div>

      {/* Right: Cart */}
    </div>
  );
};

export default Nav;
