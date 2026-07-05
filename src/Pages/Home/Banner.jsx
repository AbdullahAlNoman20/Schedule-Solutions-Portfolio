import { FaBuffer } from "react-icons/fa";
import { IoBusinessSharp } from "react-icons/io5";
import { SiFoundryvirtualtabletop, SiMicrostrategy } from "react-icons/si";
import MarqueeComponents from "./MarqueeComponents";
import { NavLink } from "react-router-dom";

const Banner = () => {
  return (
    <div className="text-white min-h-screen">
      <div className="relative h-[65vh] md:h-screen flex flex-col justify-center items-center">
        <div
          className="absolute inset-0 bg-no-repeat bg-center bg-cover"
          style={{
            backgroundImage: "url('/Life-at-Schedule-Solutions.webp')",
            contentVisibility: "auto",
            willChange: "transform",
          }}
          role="img"
          aria-label="SCHEDULE SOLUTIONS office background"
        />
        <div className="absolute inset-0 bg-black/80" />

        {/* Main content */}
        <div className="relative flex justify-center items-center flex-col z-10">
          <h1 className="text-white relative font-urbanist text-4xl md:text-5xl lg:text-6xl font-bold text-center px-4">
            Your Business, Our Expertise
          </h1>
          <NavLink
            to="/contact_us"
            aria-label="Contact SCHEDULE SOLUTIONS for BPO services and lead generation"
          >
            <button
              className="bg-sky-500 duration-300 cursor-pointer font-urbanist w-fit px-9 hover:bg-BlueDark mt-10 py-3 rounded-full text-xl"
              aria-label="Contact us button"
            >
              Contact Us
            </button>
          </NavLink>
        </div>
        <div className="hidden absolute  bottom-25  lg:flex justify-center items-center ">
          <div className="opacity-75 mt-4 border-y-[1px] pl-12 border-gray-400 p-5 text-lg text-white">
            <div className="flex justify-center gap-2">
              <div className="bg-gray-700 text-white text-2xl p-4  w-fit rounded-full">
                <IoBusinessSharp />
              </div>
              <h1>
                Lead Generation <br /> & Funding
              </h1>
            </div>
          </div>
          <div className="opacity-75 mt-4 border-[1px] p-5 text-lg border-gray-400 text-white">
            <div className="flex justify-center gap-2">
              <div className="bg-gray-700 text-white text-2xl p-4  w-fit rounded-full">
                <FaBuffer />
              </div>
              <h1>
                Back-Office Support
                <br /> & BPO{" "}
              </h1>
            </div>
          </div>
          <div className="opacity-75 mt-4 border-y-[1px] p-5 border-gray-400 text-lg text-white">
            <div className="flex justify-center gap-2">
              <div className="bg-gray-700 text-white text-2xl p-4  w-fit rounded-full">
                <SiFoundryvirtualtabletop />
              </div>
              <h1>
                Virtual Assistance <br />& Telemarketing
              </h1>
            </div>
          </div>
          <div className="opacity-75 mt-4 border-y-[1px] border-l-[1px] border-gray-400 p-5 pr-12 text-lg text-white">
            <div className="flex justify-center gap-2">
              <div className="bg-gray-700 text-white text-2xl p-4  w-fit rounded-full">
                <SiMicrostrategy />
              </div>
              <h1>
                Digital Marketing
                <br /> & Strategy
              </h1>
            </div>
          </div>
        </div>
        <div className="absolute -bottom-10">
          <MarqueeComponents></MarqueeComponents>
        </div>
      </div>
    </div>
  );
};

export default Banner;
