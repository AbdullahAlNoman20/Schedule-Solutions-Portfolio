const MissionVision = () => {
  return (
    <div className="">
      {/* Mission */}
      <div className="flex py-20 items-center justify-center  bg-gray-50 p-4 ">
        <div className="my-8 grid grid-cols-5 max-w-7xl mx-auto h-80 shadow-2xl rounded-l-full ">
          {/* Blue Card - Takes 3 columns */}
          <div className="col-span-3 relative bg-gradient-to-br from-blue-700 to-blue-400 rounded-l-2xl overflow-hidden">
            {/* Half circle in top right corner */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-400 opacity-30 rounded-full"></div>

            {/* Soft light circle glow */}
            <div className="absolute -top-20 -right-20 w-56 h-56 bg-blue-200 opacity-20 rounded-full blur-3xl"></div>

            {/* Content */}
            <div className="relative z-10 p-8 lg:p-12 flex flex-col justify-center h-full">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4">
                Mission
              </h2>
              <p className="text-blue-50 text-sm md:text-base lg:text-lg leading-relaxed">
                We deliver quality products with value, guided by fairness, care, and customer satisfaction.
              </p>
            </div>
          </div>

          {/* Image - Takes 2 columns */}
          <div className="col-span-2 h-full">
            <img
              src="/Mission.webp"
              alt="Life at SCHEDULE SOLUTIONS office – innovative tech company in Bangladesh"
              className="w-full h-full object-cover "
              loading="lazy"
            />
          </div>
        </div>
      </div>

      {/* Vision */}
      <div className="flex py-20 items-center justify-center  bg-gray-50 p-4">
        <div className="my-8 grid grid-cols-5 max-w-7xl mx-auto h-80 shadow-2xl rounded-r-full ">
          {/* Image - Takes 2 columns */}
          <div className="col-span-2 h-full">
            <img
              src="/office-work-time.webp"
              alt="Life at SCHEDULE SOLUTIONS office – innovative tech company in Bangladesh"
              className="w-full h-full object-cover "
              loading="lazy"
            />
          </div>
          {/* Blue Card - Takes 3 columns */}
          <div className="col-span-3 relative bg-gradient-to-br from-green-700 to-green-400 rounded-r-2xl overflow-hidden">
            {/* Half circle in top right corner */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-400 opacity-30 rounded-full"></div>

            {/* Soft light circle glow */}
            <div className="absolute -top-20 -right-20 w-56 h-56 bg-blue-200 opacity-20 rounded-full blur-3xl"></div>

            {/* Content */}
            <div className="relative z-10 p-8 lg:p-12 flex flex-col justify-center h-full">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4">
                Vision
              </h2>
              <p className="text-blue-50 text-sm md:text-base lg:text-lg leading-relaxed">
                Our vision is to drive growth and success for our clients while
                fostering trust and positive experiences at every step of their
                journey.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MissionVision;
