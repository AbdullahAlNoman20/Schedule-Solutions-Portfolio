const ProudProjects = () => {
  return (
    <div className=" bg-white  py-20 px-3 md:py-[7vw]">
      <div className="md:px-[5vw] lg:px-[10vw] 2xl:px-[17.5vw] ">
        <div className="flex flex-col md:flex-row justify-between">
          <h2 className="text-5xl font-semibold font-urbanist">
            Breaking Boundaries,
            <br />
            Building <span className="text-BlueDark">Dreams.</span>
          </h2>
          <p className="md:w-96 mt-5 md:mt-0">
            We work closely with our clients to understand their unique needs
            and craft tailored solutions that address challenges.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
          <div className="lg:col-span-2 rounded-3xl relative h-96 w-full overflow-hidden ">
            <img
              className="object-cover relative duration-600 hover:scale-115 h-full w-full object-center "
              src="/Customer-Support.webp"
              alt="SCHEDULE SOLUTIONS"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute pointer-events-none inset-0 bg-black/60 mix-blend-multiply"></div>
            <h2 className="absolute bottom-5 left-5 text-xl font-semibold font-urbanist text-white ">
              Customer Support
            </h2>
          </div>
          <div className=" rounded-3xl relative h-96 w-full overflow-hidden ">
            <img
              className="object-cover relative duration-600 hover:scale-115 h-full w-full object-center "
              src="/Back-Office-Support.webp"
              alt="SCHEDULE SOLUTIONS"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute pointer-events-none inset-0 bg-black/60 mix-blend-multiply"></div>
            <h2 className="absolute bottom-5 left-5 text-xl font-semibold font-urbanist text-white ">
              Back Office Support
            </h2>
          </div>
          <div className=" rounded-3xl relative h-96 w-full overflow-hidden ">
            <img
              className="object-cover relative duration-600 hover:scale-115 h-full w-full object-center "
              src="/Telemarketing-Sales.webp"
              alt="SCHEDULE SOLUTIONS"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute pointer-events-none inset-0 bg-black/60 mix-blend-multiply"></div>
            <h2 className="absolute bottom-5 left-5 text-xl font-semibold font-urbanist text-white ">
              Telemarketing Services
            </h2>
          </div>
          <div className="lg:col-span-2 rounded-3xl relative h-96 w-full overflow-hidden ">
            <img
              className="object-cover relative duration-600 hover:scale-115 h-full w-full object-center "
              src="/120.webp"
              alt="SCHEDULE SOLUTIONS"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute pointer-events-none inset-0 bg-black/60 mix-blend-multiply"></div>
            <h2 className="absolute bottom-5 left-5 text-xl font-semibold font-urbanist text-white ">
              Digital Marketing Support
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProudProjects;