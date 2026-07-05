import { FaRegCompass } from "react-icons/fa";
import { LuAnchor } from "react-icons/lu";

const CareerIntro = () => {
  return (
    <div className="flex flex-col items-center justify-center my-8  md:p-8 max-w-7xl mx-auto p-4 gap-5 ">
      <h2 className="text-xl md:text-2xl lg:text-3xl  md:w-2/3 lg:w-3/5 text-center font-bold">
        Innovators, Problem-Solvers, Team Players: <br /> This Is Schedule
        Solutions
      </h2>
      <p className="text-GreenDark  max-w-2xl mx-auto text-center  ">
        Built on a foundation of trust and excellence, we're looking for
        passionate professionals who share our commitment to delivering
        exceptional results and driving client success.
      </p>

      <div className="flex flex-col md:flex-none md:grid grid-cols-2 gap-10 mt-17 items-center justify-evenly">
        {/* ------image--------- */}
        <div className=" w-5/6 border-8 rounded-2xl flex mx-auto ">
          <img
            className="w-full "
            src="/hand-drawn-teamwork-concept_5268.webp"
            alt="SCHEDULE SOLUTIONS Career Opportunities"
            loading="lazy"
          />
        </div>

        {/* ---------card----------- */}
        <div className="  ">
          {/* ======1st======= */}
          <div className=" flex flex-col gap-9">
            <div className="flex justify-between items-center item gap-5">
              <FaRegCompass className="text-9xl bg-gray-200 rounded-xl p-2.5 h-1/2 self-start" />

              <div className="flex flex-col gap-3">
                <h2 className="text-xl">Our Approach</h2>
                <p className="text-sm">
                  We believe in empowering our team through continuous learning,
                  structured training, and hands-on experience. Our delivery
                  model ensures every team member has the tools and support
                  needed to excel.
                </p>
              </div>
            </div>

            <div className="flex justify-between items-center item gap-5">
              <LuAnchor className="text-9xl bg-gray-200 rounded-xl p-2.5 h-1/2 self-start" />

              <div className="flex flex-col gap-3">
                <h2 className="text-xl">Our Values</h2>
                <p className="text-sm">
                  Integrity, innovation, and dedication define us. We foster a
                  collaborative environment where diverse talents come together
                  to create exceptional customer experiences and measurable
                  business outcomes.
                </p>
              </div>
            </div>
          </div>
          <hr className="h-[2px] bg-gray-400/80 border-0 my-9" />

          <div>
            <h2 className="text-sm md:text-base lg:text-lg font-medium leading-relaxed">
              <span className="inline-block">
                Open Positions <sup className="font-light">01</sup>
              </span>
              <span className="mx-1 md:mx-2">|</span>
              <span className="inline-block">
                Transparency <sup className="font-light">02</sup>
              </span>
              <span className="mx-1 md:mx-2">|</span>
              <span className="inline-block">
                Career Benefits <sup className="font-light">03</sup>
              </span>
              <span className="mx-1 md:mx-2">|</span>
              <span className="inline-block">
                Expert Team <sup className="font-light">04</sup>
              </span>
              <span className="mx-1 md:mx-2">|</span>
              <span className="inline-block">
                Satisfaction Guarantee <sup className="font-light">05</sup>
              </span>
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CareerIntro;