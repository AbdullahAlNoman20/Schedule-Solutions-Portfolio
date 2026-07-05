import React from "react";
import SEO from "../../Components/SEO";
import {
  FaHeadset,
  FaSmile,
  FaChartLine,
  FaIndustry,
  FaBuilding,
  FaHospital,
  FaLaptopCode,
  FaTruck,
} from "react-icons/fa";

const CustomerSupport = () => {
  return (
    <>
      <SEO
        title="Customer Support - SCHEDULE SOLUTIONS"
        description="Discover how SCHEDULE SOLUTIONS delivers 24/7 exceptional customer support that drives business growth across industries."
        keywords="customer support, 24/7 BPO, technical support, SCHEDULE SOLUTIONS, MCA leads"
        url="https://schedulesolutionsbpo.com/customer_support"
        image="/Customer Support.png"
      />

      <main className="text-gray-800">
        <div
          className="bg-cover bg-center flex justify-center items-center py-65 h-[60vh] text-center relative"
          style={{ backgroundImage: "url('/Customer-Support.webp')" }}
        >
          <div className="absolute inset-0 bg-[#194DB1]/70"></div>
          <div className="relative z-10 text-white">
            <h1 className="text-5xl font-bold mb-4">
              Our Solutions to Drive Your Success
            </h1>
            <p className="text-lg max-w-3xl mx-auto">
              Empowering your business through exceptional support, advanced
              technology, and tailored industry expertise.
            </p>
          </div>
        </div>

        {/* EXCEPTIONAL SUPPORT */}
        <section className="py-20 px-6 md:px-12 text-center">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-[#194DB1] mb-6">
              Exceptional Customer Support That Drives Growth
            </h2>
            <p className="text-gray-700 leading-relaxed max-w-4xl mx-auto lg:text-lg">
              Our customer support teams go beyond answering questions—they are
              the heartbeat of your business. They build lasting relationships
              with clients, provide valuable insights, and enhance brand
              reputation and loyalty.
            </p>
          </div>
        </section>

        {/* SUPPORT ANYTIME */}
        <section className="py-20 px-6 md:px-12 bg-[#dcf7f9] text-center">
          <div className="max-w-6xl mx-auto mb-12">
            <h2 className="text-4xl font-bold text-[#194DB1]">
              Exceptional Support, Anytime Your Customers Need It
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
            {[
              {
                title: "24/7 Professional Phone Support",
                desc: "Our skilled agents are available around the clock for smooth experiences.",
              },
              {
                title: "Expert Email Support",
                desc: "Every query is handled accurately, efficiently, and with care.",
              },
              {
                title: "Round-the-Clock Solutions",
                desc: "Dedicated team available 24/7 across all digital channels.",
              },
              {
                title: "Reliable IT & Technical Support",
                desc: "Troubleshooting and maintenance to ensure smooth operation.",
              },
              {
                title: "Order & Billing Support",
                desc: "Dedicated agents handle order tracking, refunds, and billing.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-8 transition-all duration-300"
              >
                <h3 className="text-2xl font-semibold text-[#2F8266] mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-700">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* INDUSTRIES WE SERVE */}
        <section className="py-5 px-6 md:px-12 ">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-[#194DB1] mb-8">
              Industries We Serve
            </h2>
            <p className="text-gray-700 leading-relaxed max-w-4xl mx-auto mb-24">
              At SCHEDULE SOLUTIONS, we provide specialized BPO and lead generation
              services across a diverse range of industries. Our expertise allows us
              to deliver tailored solutions that meet the unique needs of each sector,
              helping businesses streamline operations, generate high-quality leads,
              and achieve measurable growth.
            </p>

            <div className="grid md:grid-cols-3 gap-16 place-items-center ">
              {[
                {
                  icon: <FaIndustry className="text-4xl text-[#2F8266]" />,
                  title: "Merchant Cash Advance (MCA)",
                  desc: "Fresh, real-time, and exclusive leads to drive funding opportunities.",
                },
                {
                  icon: <FaBuilding className="text-4xl text-[#2F8266]" />,
                  title: "Lines of Credit (LOC) & Term Loans",
                  desc: "Supporting financing companies with targeted prospecting and submissions.",
                },
                {
                  icon: <FaLaptopCode className="text-4xl text-[#2F8266]" />,
                  title: "Equipment Financing & SBA Loans",
                  desc: "Generating qualified leads and assisting with application processes.",
                },
                {
                  icon: <FaChartLine className="text-4xl text-[#2F8266]" />,
                  title: "A/R Financing & SBA",
                  desc: "Providing verified leads and tailored support for Accounts Receivable and SBA funding solutions.",
                },
                {
                  icon: <FaTruck className="text-4xl text-[#2F8266]" />,
                  title: "Startup & Small Business Financing",
                  desc: "Helping new businesses connect with the right funding partners.",
                },
                {
                  icon: <FaHospital className="text-4xl text-[#2F8266]" />,
                  title: "Real Estate & Insurance",
                  desc: "Delivering qualified, exclusive leads for stronger engagement and higher conversions.",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="group relative w-65 h-65 bg-white rotate-45 flex items-center justify-center  transition-all duration-500 "
                >
                  <div className="text-center -rotate-45 transition-all duration-500 px-4">
                    <div className="flex justify-center mb-3">{item.icon}</div>
                    <h4 className="text-lg font-semibold text-[#194DB1] mb-2">
                      {item.title}
                    </h4>
                    <p className="text-gray-700 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-gray-700 leading-relaxed max-w-3xl mx-auto mt-25">
              With our deep industry knowledge, advanced technology, and dedicated
              team, SCHEDULE SOLUTIONS ensures every client receives customized
              services that enhance efficiency, growth, and ROI.
            </p>
          </div>
        </section>


        {/* HOW CUSTOMER SUPPORT SETS YOU ON THE RIGHT TRACK */}
        <section className="py-20 px-6 md:px-12 bg-[#dcf7f9]">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 items-center gap-12">

            <div>
              <h2 className="text-4xl font-bold text-[#194DB1] mb-6">
                How Customer Support Sets You on the Right Track
              </h2>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start gap-3">
                  <FaHeadset className="text-[#2F8266] text-2xl mt-1" />
                  <span>
                    <strong>Timely Guidance:</strong> Our support team ensures
                    clients always know the next best step.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <FaSmile className="text-[#2F8266] text-2xl mt-1" />
                  <span>
                    <strong>Customer Empowerment:</strong> We train and assist
                    users to handle services confidently.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <FaChartLine className="text-[#2F8266] text-2xl mt-1" />
                  <span>
                    <strong>Business Growth:</strong> Through proactive support,
                    we keep your business running seamlessly.
                  </span>
                </li>
              </ul>
            </div>

            <div className="relative">
              <img
                src="/Customer-Support.webp"
                alt="Customer Support Team Scadule Solutions"
                className="w-full h-[400px] object-cover border-[8px] border-[#194DB1] rounded-tr-[50px] rounded-bl-[50px]"
              />
            </div>
          </div>
        </section>

        <div
          className="bg-cover bg-center py-16 text-center relative"
          style={{ backgroundImage: "url('/Customer-Support.webp')" }}
        >
          <div className="absolute inset-0 bg-[#194DB1]/75"></div>
          <div className="relative z-10 text-white">
            <h2 className="text-4xl font-bold mb-3">
              Let’s Drive Your Success Together
            </h2>
            <p className="text-lg mb-6">
              Ready to experience world-class BPO and customer support
              solutions?
            </p>
            <button className="bg-white text-[#194DB1] font-semibold py-3 px-10 rounded-full shadow-md hover:bg-[#2F8266] hover:text-white transition-all duration-300">
              Get Started Today
            </button>
          </div>
        </div>
      </main>
    </>
  );
};

export default CustomerSupport;
