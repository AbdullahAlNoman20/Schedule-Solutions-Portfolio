import { NavLink } from "react-router-dom";

const TopHeading = () => {
  return (
    <div className=" py-[9vw] bg-white">
      <div className="flex flex-col md:flex-row h-full justify-center items-center gap-10 px-3 md:px-[5vw] lg:px-[10vw] 2xl:px-[20vw]">
        <div className="flex-1  ">
          <img
            src="30.webp"
            className=" rounded-4xl md:h-96 object-center object-cover"
            alt="Life at SCHEDULE SOLUTIONS office – innovative tech company in Bangladesh"
          />
        </div>
        <div className="flex-1 space-y-8">
          <h1 className="text-4xl font-semibold font-urbanist ">
            SCHEDULE SOLUTIONS (BPO)
          </h1>
          <div className="w-20 h-[2px] bg-BlueDark"></div>
          <p className="[word-spacing:0.3rem] whitespace-pre-line  text-justify">
            At SCHEDULE SOLUTIONS, excellence isn’t just a goal—it’s a standard.
            We combine industry expertise, advanced technology, and a dedicated
            team to ensure every service we deliver drives measurable results
            for our clients.
          </p>
          <NavLink
            to="/about_us"
            aria-label="Learn more about SCHEDULE SOLUTIONS BPO services and company"
          >
            <button className="bg-sky-500 text-white duration-300 cursor-pointer font-urbanist w-fit px-9 hover:bg-BlueDark py-2 rounded-full text-xl">
              Learn More
            </button>
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default TopHeading;