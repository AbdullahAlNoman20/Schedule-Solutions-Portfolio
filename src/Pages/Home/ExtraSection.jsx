import { NavLink } from "react-router-dom";

const ExtraSection = () => {
  return (
    <div className="py-[9vw] bg-white">
      <div className="flex flex-col md:flex-row h-full justify-center items-center gap-10 px-3 md:px-[5vw] lg:px-[10vw] 2xl:px-[17.5vw]">
        <div className="flex-1">
          <img
            src="/5555.webp"
            className="rounded-4xl md:h-150 object-center object-cover w-full"
            alt="Life and work culture at Schedule Business Solutions office in Bangladesh"
            loading="lazy"
            decoding="async"
            width="600"
            height="600"
          />
        </div>
        <div className="flex-1 space-y-8">
          <h2 className="text-3xl md:text-4xl font-semibold font-urbanist">
             Life at SCHEDULE SOLUTIONS (BPO)
          </h2>
          <div className="w-20 h-[2px] bg-BlueDark"></div>
          <p className="[word-spacing:0.3rem] whitespace-pre-line text-justify leading-relaxed">
            Schedule Business Solution (SBS) is one of the fastest-growing
            telemarketing companies in Bangladesh. Since its inception in 2019,
            we have worked hard to develop the company and adapt to any
            circumstances, making SBS the best version of itself. With a dynamic
            and energetic team on our side, SBS thrives on providing skilful
            delivery of services and, most importantly, utmost customer
            satisfaction. We started with only a handful of telemarketers in the
            beginning. However, in the past few years, we have masterfully
            survived the blows of COVID-19 and have proudly stepped into a
            progressive stage with a team of nearly 50+ employees and a bigger
            office. We take pride in our empowered management team, who are
            working synergistically every day to make better improvements in
            this company.
          </p>
          <NavLink
            to="/life_With_Us"
            aria-label="Explore work culture and life at Schedule Business Solutions"
          >
            <button className="bg-sky-500 text-white duration-300 cursor-pointer font-urbanist w-fit px-9 hover:bg-BlueDark py-2 rounded-full text-xl">
              Explore Our Work Culture
            </button>
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default ExtraSection;