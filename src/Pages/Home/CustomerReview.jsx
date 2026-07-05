import Slider from "./Slider";

const CustomerReview = () => {
  return (
    <section className="px-3 md:px-[5vw]  bg-white py-[5vw] lg:px-[10vw] 2xl:px-[17.5vw]">
      <div className="flex flex-col md:flex-row gap-6 ">
        {/* Left side */}
        <div className="relative  ">
          <div className=" rounded-3xl h-full xl:h-110 relative overflow-hidden ">
            <img
              className="object-cover h-full relative duration-600 hover:scale-115   object-center "
              src="/Hear-from-Our-Customers.webp"
              alt="SCHEDULE SOLUTIONS"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute pointer-events-none inset-0 bg-black/60 mix-blend-multiply"></div>
          </div>

          <div className="absolute top-6 left-6 text-white text-3xl font-semibold leading-tight drop-shadow-md">
            <p>Hear from Our</p>
            <p>Customer.</p>
          </div>

          <div className="absolute bottom-6 space-y-2 right-6 bg-BlueDark text-white rounded-xl py-4 px-6 w-[140px] text-center shadow-md">
            <p className="text-5xl font-bold font-urbanist leading-none">4.9</p>

            <p className="text-xs text-gray-100">(320+ Clients Reviews)</p>
          </div>
        </div>

        {/* Right side */}

        <div className="md:w-1/2 ">
          <Slider></Slider>
        </div>
      </div>
    </section>
  );
};

export default CustomerReview;
