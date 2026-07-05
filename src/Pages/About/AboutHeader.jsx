const AboutHeader = () => {
  return (
    <div className="text-white relative md:h-[60vh] flex flex-col justify-center items-center py-30 md:py-0 overflow-hidden">
      <img
        src="/laptop.webp" // your local image path
        alt="Team working on business solutions with laptop and glasses"
        className="absolute inset-0 w-full h-full object-cover"
        loading="eager"
      />
      <div className="absolute inset-0 bg-BlueDark/80"></div>
      <div className="relative flex justify-center items-center flex-col text-center px-4">
        <h1 className="font-urbanist text-3xl md:text-4xl lg:text-6xl font-bold">
          Turning Your Vision Into Reality
        </h1>
        <p className="mt-4 max-w-5xl text-base lg:text-lg">
          We bring your ideas to life with precision and purpose. Our company is
          built on a foundation of trust, innovation, and excellence — providing
          customized BPO and lead generation solutions that empower businesses
          to grow. We take pride in understanding our clients’ goals, delivering
          tailored strategies, and ensuring measurable results that drive
          success. Your growth is our mission, and your imagination is where it
          all begins.
        </p>
      </div>
    </div>
  );
};

export default AboutHeader;
