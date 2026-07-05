import React from "react";
import { FaShareAlt, FaPenNib, FaBullhorn, FaChartLine, FaEnvelopeOpenText, FaPaperPlane } from "react-icons/fa";
import { IoIosCall } from "react-icons/io";

const DigitalMarketingSupport = () => {
  const services = [
    {
      id: 1,
      icon: <FaShareAlt />,
      title: "Social Media Management",
      description:
        "Build meaningful connections and amplify your brand across multiple social platforms.",
    },
    {
      id: 2,
      icon: <FaPenNib />,
      title: "Content Strategy",
      description:
        "Craft engaging content that informs, inspires, and converts visitors into customers.",
    },
    {
      id: 3,
      icon: <FaBullhorn />,
      title: "Paid Advertising",
      description:
        "Target the right audience with precision through effective ad campaigns.",
    },
    {
      id: 4,
      icon: <FaChartLine />,
      title: "Data & Insights",
      description:
        "Measure your campaigns, uncover trends, and refine strategies with actionable analytics.",
    },
    {
      id: 5,
      icon: <FaEnvelopeOpenText />,
      title: "Email Campaigns",
      description:
        "Deliver personalized messages that nurture prospects and boost engagement.",
    },
    {
      id: 6,
      icon: <FaPaperPlane />,
      title: "Direct Messaging Marketing",
      description:
        "Leverage a network of partners to expand reach and drive performance-based growth.",
    },
  ];

  return (
    <div className="bg-white text-gray-800">
      {/* HERO SECTION */}
      <div className="relative h-[60vh] flex flex-col justify-center items-center text-white">
        <div className="absolute inset-0 bg-[url('/telimarketing.webp')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-BlueDark/70"></div>
        <div className="relative text-center px-6">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-5">
            Digital Marketing Support
          </h1>
          <p className="text-gray-200 text-base lg:text-lg max-w-3xl mx-auto">
            Elevate your brand visibility and business growth with our
            comprehensive digital marketing solutions—strategically designed to
            connect you with the right audience.
          </p>
        </div>
      </div>

      {/* MAIN CONTENT SECTION */}
      <div className="px-4 lg:px-[8vw] xl:px-[12vw] py-[6vw] space-y-6">
        <h2 className="text-4xl md:text-5xl font-semibold text-center mb-6">
          Accelerate Your Business Growth Through Digital Marketing Solutions
        </h2>

        <p className="text-gray-700 text-lg text-center max-w-5xl mx-auto">
          Digital Marketing uses the power of online platforms and advanced
          analytics to connect your business with the right audience at the
          right moment.
        </p>

        <p className="text-gray-700 text-lg text-center max-w-5xl mx-auto">
          Unlock the full potential of your business with our strategic digital
          marketing solutions. From increasing brand awareness to generating
          leads, we provide tools and expertise to fuel your growth.
        </p>
      </div>

      {/* SERVICES SECTION */}
      <div className=" px-3 lg:px-[6vw] xl:px-[10vw]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service) => (
            <div
              key={service.id}
              className="p-6 border border-gray-300 rounded-2xl hover:shadow-lg transition duration-300 space-y-4"
            >
              <div className="flex justify-center text-blue-700 text-5xl mb-3">
                {service.icon}
              </div>
              <h2 className="text-2xl font-medium text-center">
                {service.title}
              </h2>
              <p className="text-center text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CALL TO ACTION */}
      <div className="text-white mt-[6vw]">
        <div className="relative flex flex-col justify-center items-center py-24 text-center">
          <div className="absolute inset-0 bg-[url('/120.webp')] bg-no-repeat bg-bottom bg-cover"></div>
          <div className="absolute inset-0 bg-BlueDark/70"></div>
          <div className="relative flex flex-col items-center space-y-5 px-6">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
              Ready to Take Your Marketing to 
the Next Level?
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl">
              Book a Strategy Call
            </p>
            <div className="flex items-center justify-center text-3xl gap-2">
              <IoIosCall />
              <p className="text-white text-xl">+8801700649963</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DigitalMarketingSupport;
