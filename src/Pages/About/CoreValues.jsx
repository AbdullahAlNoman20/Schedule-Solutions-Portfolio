const CoreValues = () => {
  const values = [
    {
      title: "Expert Communication",
      description:
        "Our team consists of skilled communicators and excellent listeners who build meaningful relationships through natural engagement.",
    },
    {
      title: "Solutions-Focused",
      description:
        "We highlight real benefits over feature-heavy pitches, asking insightful questions and handling objections with grace.",
    },
    {
      title: "Persistent & Professional",
      description:
        'Driven by persistence and determination, our team knows that each "no" brings us closer to the next "yes."',
    },
  ];

  return (
    <>
      <div className="my-8 flex  items-center justify-center p-4 md:p-8 max-w-7xl mx-auto">
        <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12 items-center">
          {/* Left Content */}
          <div className=" space-y-6 text-center md:text-left col-span-2">
            <h2 className="text-4xl font-semibold font-urbanist ">
              Our Core Values
            </h2>
            <div className="w-20 h-[2px] bg-BlueDark"></div>

            <p className="[word-spacing:0.3rem] whitespace-pre-line  text-justify">
              At the heart of our success is a team that combines knowledge,
              confidence, and a positive mindset. We value a solutions-focused
              approach—highlighting real benefits over feature-heavy pitches—and
              the ability to engage naturally with decision-makers. Our experts
              are skilled communicators, excellent listeners, and relationship
              builders who ask insightful questions, handle objections
              gracefully, and maintain professionalism at every touchpoint. They
              manage their time efficiently, stay focused, and are driven by
              persistence and determination. Rejection is part of the process,
              and our team knows that each “no” brings them closer to the next
              “yes.” We believe that success comes from teamwork, expertise, and
              a commitment to delivering value with every conversation.
            </p>
          </div>

          <div className="relative flex items-center justify-center mt-8 md:mt-10 col-span-1 mx-auto lg:mx-0">
            <img
                src="/core-value.webp"
                alt="Life at SCHEDULE SOLUTIONS office – innovative tech company in Bangladesh"
                className="w-full rounded-2xl h-full object-cover"
                loading="lazy"
                width="800"
                height="600"
              />
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-5 md:gap-3 lg:gap-7 max-w-7xl mx-auto my-16 ">
        {values.map((value, index) => (
          <div
            key={index}
            className="relative bg-white p-10 rounded-2xl shadow-[0_10px_40px_rgba(25,77,177,0.08)]
                    overflow-hidden transition-transform duration-700 ease-in-out  group"
          >
            <div
              className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-400 to-sky-400
                      scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-700 ease-in-out"
            ></div>

            <div className="flex flex-col items-start space-y-4 relative z-10">
              <h3 className="lg:text-xl font-semibold text-blue-900">
                {value.title}
              </h3>
              <p className="text-gray-600 text-sm lg:text-base leading-relaxed">
                {value.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default CoreValues;
