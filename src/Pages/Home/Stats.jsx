import CountUp from "react-countup";
import { IoMdDoneAll } from "react-icons/io";
import { PiHeartStraightFill } from "react-icons/pi";
import { VscPreview } from "react-icons/vsc";
import { useInView } from "react-intersection-observer";

const Stats = () => {
  const { ref, inView } = useInView({
    triggerOnce: true, // Only trigger once
    threshold: 0.3, // Trigger when 30% is visible
  });

  return (
    <div className="bg-gray-200 text-white py-[7vw]">
      <div
        ref={ref}
        className="grid grid-cols-1 lg:grid-cols-3 font-urbanist gap-10 px-3 md:px-[5vw] lg:px-[10vw] 2xl:px-[17vw]"
      >
        <div className="p-9  bg-white text-zinc-700 h-82 rounded-3xl text-xl  ">
          <div className="flex  justify-between flex-row w-full ">
            <div className="bg-gray-100 p-3 h-fit rounded-full text-emerald-600 ">
              <IoMdDoneAll className="text-5xl " />
            </div>
            <h2 className="font-bold">01.</h2>
          </div>
          <h1 className="text-lg tracking-wider font-urbanist mt-20">
            Projects Completed.
          </h1>
          <h1 className="text-7xl mt-3 font-medium font-dmSans">
            {inView ? <CountUp start={0} end={97} duration={2.5} /> : 0}%
          </h1>
        </div>
        <div className="lg:col-span-2 flex justify-end flex-row  items-center  pl-[3vw]  rounded-3xl">
          <h1 className="text-3xl md:text-4xl lg:text-5xl w-3/4 text-zinc-600 font-medium font-dmSans">
            Driving into Excellence & Innovation: Your Trusted Partner for
            Sustainable Business Success.
          </h1>
          <div className=" rounded-3xl relative h-82 w w-40 overflow-hidden ">
            <img
              className="object-cover relative duration-600 hover:scale-105 h-full w-full object-center "
              src="/3.webp"
              alt="SCHEDULE SOLUTIONS"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute pointer-events-none inset-0 bg-black/60 mix-blend-multiply"></div>
          </div>
        </div>

        <div className=" rounded-3xl relative h-82 w-full overflow-hidden ">
          <img
            className="object-cover relative duration-600 hover:scale-105 h-full w-full object-center "
            src="/2.webp"
            alt="SCHEDULE SOLUTIONS"
            loading="lazy"
            decoding="async"
          />
          <div className="absolute pointer-events-none inset-0 bg-black/50 mix-blend-multiply"></div>
          <div className="avatar-group absolute top-5 left-5 -space-x-4">
            <div className="avatar border-zinc-700">
              <div className="w-12 border-zinc-700">
                <img
                  src="/customer-1.webp"
                  alt="customer of SCHEDULE SOLUTIONS office – innovative tech company in Bangladesh"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
            <div className="avatar border-zinc-700">
              <div className="w-12">
                <img
                  src="/customer-2.webp"
                  alt="customer of SCHEDULE SOLUTIONS office – innovative tech company in Bangladesh"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
            <div className="avatar border-zinc-700">
              <div className="w-12">
                <img
                  src="/3-customer-3.webp"
                  alt="customer of SCHEDULE SOLUTIONS office – innovative tech company in Bangladesh"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
            <div className="avatar border-zinc-700 avatar-placeholder ">
              <div className="bg-neutral text-neutral-content w-12 rounded-full">
                <span className="text-3xl">+</span>
              </div>
            </div>
          </div>
          <h1 className="absolute bottom-5 left-6 text-lg tracking-wider font-urbanist">
            We have 100+ happy customer.
          </h1>
        </div>
        <div className="p-9 bg-white text-zinc-700 h-82 rounded-3xl text-xl  ">
          <div className="flex  justify-between flex-row w-full ">
            <div className="bg-gray-100 p-4 h-fit rounded-full text-emerald-600 ">
              <VscPreview className="text-4xl " />
            </div>
            <h2 className="font-bold">02.</h2>
          </div>
          <h1 className="text-lg tracking-wider font-urbanist mt-20">
            Total Projects
          </h1>
          <h1 className="text-7xl mt-3 font-medium font-dmSans">
            {inView ? <CountUp start={0} end={500} duration={2.5} /> : 0}+
          </h1>
        </div>
        <div className="p-9 bg-white text-zinc-700 h-82 rounded-3xl text-xl  ">
          <div className="flex  justify-between flex-row w-full ">
            <div className="bg-gray-100 p-5 h-fit rounded-full text-emerald-600 ">
              <PiHeartStraightFill className="text-3xl " />
            </div>
            <h2 className="font-bold">03.</h2>
          </div>
          <h1 className="text-lg tracking-wider font-urbanist mt-20">
            Positive Reviews
          </h1>
          <h1 className="text-7xl mt-3 font-medium font-dmSans">
            {inView ? <CountUp start={0} end={320} duration={2.5} /> : 0}+
          </h1>
        </div>
      </div>
    </div>
  );
};

export default Stats;
