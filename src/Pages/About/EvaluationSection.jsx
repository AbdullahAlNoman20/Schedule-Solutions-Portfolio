const EvaluationSection = () => {
  return (
    <div className="my-22 md:my-40 flex  items-center justify-center p-4 md:p-8 max-w-7xl mx-auto">
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12 items-center">
        {/* Left Content */}
        <img
          src="/30.webp"
          alt="Life at SCHEDULE SOLUTIONS office – innovative tech company in Bangladesh"
          className="w-full h-full object-cover rounded-3xl "
        />

        {/* right */}
        <div className=" space-y-6 text-center md:text-left col-span-2">
          <h2 className="text-4xl font-semibold font-urbanist ">
            Our Evaluation
          </h2>
          <div className="w-20 h-[2px] bg-BlueDark"></div>

          <p className="[word-spacing:0.3rem] whitespace-pre-line  text-justify">
            At SCHEDULE SOLUTIONS, we believe that a seamless client experience
            is the key to business success. Founded on the principles of
            efficiency, scalability, and measurable growth, we provide
            specialized BPO services that empower funding companies to connect
            with qualified prospects and optimize operations. From our delivery
            center in Bangladesh, our dedicated team leverages advanced
            technology and structured processes to ensure reliable, high-quality
            results that drive long-term client satisfaction.
          </p>
        </div>
      </div>
    </div>
  );
};

export default EvaluationSection;
