const CareerHeading = () => {
  return (
    <div className="text-white">
      <section
        className="relative h-[70vh] bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage:
            "url('/Join-Our-Team-at-Schedule-Solutions-(BPO).webp')",
        }}
      >
        <div className="absolute inset-0 bg-[#194DB1]/70"></div>
        <div className="relative  flex justify-center items-center flex-col">
          <h1 className="text-white relative text-center font-urbanist text-3xl md:text-4xl lg:text-6xl font-bold md:w-2/3">
            Join Our Team at SCHEDULE SOLUTIONS (BPO)
          </h1>
          <p className="text-white mt-4 max-w-5xl text-center px-4 text-base lg:text-lg">
            Be a part of the incredible SCHEDULE SOLUTIONS (BPO) Family and take
            your career to the next level.
          </p>
        </div>
      </section>
    </div>
  );
};

export default CareerHeading;
