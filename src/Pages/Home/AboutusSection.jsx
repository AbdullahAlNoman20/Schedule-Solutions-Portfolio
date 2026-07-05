import React from "react";
import { NavLink } from "react-router-dom";

const AboutusSection = () => {
  return (
    <div className="py-[9vw] bg-white">
      <div className="flex flex-col md:flex-row h-full justify-center items-center gap-10 px-3 md:px-[5vw] lg:px-[10vw] 2xl:px-[20vw]">
        <div className="flex-1">
          <img
            src="/office-work-time.webp"
            className="rounded-4xl md:h-130 object-center object-cover w-full"
            alt="SCHEDULE SOLUTIONS BPO office workspace and team environment"
            loading="lazy"
            decoding="async"
            width="600"
            height="520"
          />
        </div>
        <div className="flex-1 space-y-8">
          <h2 className="text-3xl md:text-4xl font-semibold font-urbanist">
            SCHEDULE SOLUTIONS (BPO)
          </h2>
          <div className="w-20 h-[2px] bg-BlueDark"></div>
          <p className="[word-spacing:0.3rem] whitespace-pre-line text-justify leading-relaxed">
            SCHEDULE SOLUTIONS was founded in June 2023 on the principle that a
            seamless client experience is essential for success in the business
            funding industry. We recognize that outsourcing goes beyond reducing
            costs—it encompasses scalability, efficiency, and driving real
            growth. Operating from our delivery center in Bangladesh, we provide
            specialized BPO services with a strong focus on Merchant Cash
            Advance (MCA) lead generation and funding solutions. Our dedicated
            management team and secure global network infrastructure ensure
            smooth operations, quick delivery, and reliable results. For
            businesses seeking a fast, cost-effective, and hassle-free way to
            connect with qualified prospects, SCHEDULE SOLUTIONS is the trusted
            partner you can rely on.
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

export default AboutusSection;