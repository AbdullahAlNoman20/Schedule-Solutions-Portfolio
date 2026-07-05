import React from "react";
import {
  FaClipboardList,
  FaShoppingCart,
  FaDatabase,
  FaCalculator,
  FaStore,
  FaPhoneAlt,
  FaPhoneVolume,
} from "react-icons/fa";
import SEO from "../../Components/SEO";

const services = [
  {
    icon: <FaClipboardList className="w-10 h-10 text-[#194DB1]" />,
    title: "Streamlined Administrative Support",
    description:
      "Our administrative support services ensure your business operates smoothly and efficiently. We handle data organization, reports, workflows, and communication, allowing your team to focus on growth and strategy.",
  },
  {
    icon: <FaShoppingCart className="w-10 h-10 text-[#194DB1]" />,
    title: "Seamless Order Management",
    description:
      "We manage the entire order process — from confirmations to delivery — ensuring accuracy, speed, and transparency. Our process enhances efficiency and builds stronger customer satisfaction.",
  },
  {
    icon: <FaDatabase className="w-10 h-10 text-[#194DB1]" />,
    title: "Unlock Insights with Our Data Mining Solutions",
    description:
      "We transform raw data into actionable insights using advanced analytics tools. Identify trends, optimize strategies, and stay ahead with data-driven decisions that empower business growth.",
  },
  {
    icon: <FaCalculator className="w-10 h-10 text-[#194DB1]" />,
    title: "Accounting & Bookkeeping Solutions",
    description:
      "Our experts manage your finances — from daily transactions to financial reporting — ensuring accuracy, compliance, and clarity for confident decision-making.",
  },
  {
    icon: <FaStore className="w-10 h-10 text-[#194DB1]" />,
    title: "E-Commerce Store Management Made Simple",
    description:
      "We handle everything from catalog and inventory management to order processing and performance optimization — ensuring smooth, efficient, and profitable online operations.",
  },
  {
    icon: <FaPhoneVolume className="w-10 h-10 text-[#194DB1]" />,
    title: "Outbound Telemarketing Solutions",
    description:
      "Our professional telemarketing team connects with prospects, presents your products effectively, and drives conversions — enhancing sales growth through meaningful conversations.",
  },
  {
    icon: <FaPhoneAlt className="w-10 h-10 text-[#194DB1]" />,
    title: "Professional Inbound Call Solutions",
    description:
      "We manage all incoming calls with professionalism and care. Our team ensures every interaction reflects your brand’s commitment to quality, strengthening loyalty and trust.",
  },
];

const BackOfficeSupport = () => {
  return (
    <>
      <SEO
        title="Comprehensive Back Office Solutions - SCHEDULE SOLUTIONS"
        description="Explore SCHEDULE SOLUTIONS’ professional back office support — from administrative and accounting services to data mining, e-commerce management, and telemarketing solutions."
        keywords="back office support, BPO services, order management, data mining, bookkeeping, telemarketing, SCHEDULE SOLUTIONS"
        url="https://schedulesolutionsbpo.com/back_office_support"
        image="/Back Office Support.png"
      />

      <main className="text-gray-800">
        {/* Banner Section */}
        <div
          className="bg-cover bg-center flex justify-center items-center py-65 h-[60vh] text-center relative"
          style={{ backgroundImage: "url('/Back-Office-Support.webp')" }}
        >
          <div className="absolute inset-0 bg-[#194DB1]/70"></div>
          <div className="relative z-10 text-white">
            <h1 className="text-5xl font-bold mb-4">
              Comprehensive Back Office Solutions
            </h1>
            <p className="text-lg max-w-3xl mx-auto">
              Streamline operations, boost productivity, and empower your team
              with SCHEDULE SOLUTIONS’ tailored back-office support.
            </p>
          </div>
        </div>

        {/* Services Section */}
        <section className="py-20 px-6 md:px-12 bg-gray-50">
          <div className="max-w-6xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-bold text-[#194DB1] mb-6">
              Empowering Your Business from Behind the Scenes
            </h2>
            <p className="text-gray-700 leading-relaxed max-w-4xl mx-auto">
              At SCHEDULE SOLUTIONS, we offer a comprehensive range of
              back-office services that enhance efficiency, accuracy, and
              growth. From administrative tasks to data-driven insights, our
              expertise helps you focus on what matters most — innovation and
              customer success.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 border border-gray-100 text-center flex flex-col items-center justify-start transition-transform"
              >
                <div className="mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold text-[#194DB1] mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed text-justify">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
};

export default BackOfficeSupport;
