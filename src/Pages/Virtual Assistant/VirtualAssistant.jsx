import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import SEO from "../../Components/SEO";

const assistantFeatures = [
  {
    title: "Maximize Efficiency with a Virtual Executive Assistant",
    description:
      "Take your business operations to the next level with a Virtual Executive Assistant who works as an extension of your team. From managing invoices and tracking finances to organizing schedules and handling routine tasks, we handle the details so you can concentrate on growth and strategy. Our virtual assistance reduces administrative burdens, cuts unnecessary costs, and ensures your business runs smoothly—without the overhead of a full-time in-house employee. Gain reliable, professional support tailored to your needs and reclaim your time for the decisions that truly drive your success.",
  },
  {
    title: "Save Smart with a Virtual Executive Assistant",
    description:
      "Hiring a Virtual Executive Assistant gives your business professional support without the heavy overhead. You only pay for the hours and tasks you need, eliminating costs like full-time salaries, benefits, and office setup. Our virtual professionals come fully equipped and ready to manage your operations efficiently. The result? Streamlined workflow, reduced expenses, and a flexible solution that grows with your business.",
  },
  {
    title: "Boost Efficiency with a Virtual Executive Assistant",
    description:
      "Experience the power of working smarter with a Virtual Executive Assistant. From managing your calendar to streamlining daily tasks, your assistant ensures everything runs smoothly. Enjoy organized workflows, easy access to essential files, and a secure system for passwords and important information. With seamless collaboration and minimized distractions, your team can focus on what truly matters—getting results faster and more efficiently.",
  },
  {
    title: "Save Money and Stay Efficient with a Virtual Executive Assistant",
    description:
      "A Virtual Executive Assistant gives you the expertise your business needs without the overhead of a full-time hire. You only pay for the hours or tasks you require, eliminating costs like benefits, payroll taxes, and office setup. Our virtual team comes fully equipped with their own tools and technology, letting you focus on growth while keeping operational expenses low. Experience professional support that adapts to your business—efficient, flexible, and cost-effective.",
  },
];

const VirtualAssistant = () => {
  return (
    <>
      <SEO
        title="Virtual Executive Assistant - SCHEDULE SOLUTIONS"
        description="Access skilled virtual assistants who streamline operations, reduce costs, and maximize efficiency for your business."
        keywords="virtual assistant, remote assistant, business support, SCHEDULE SOLUTIONS, efficiency"
        url="https://schedulesolutionsbpo.com/virtual_assistant"
        image="/Virtual-Assistance.webp"
      />

      <main className="text-gray-800">
        {/* Hero Section */}
        <div
          className="bg-cover bg-center flex justify-center items-center  py-32 h-[60vh] text-center relative"
          style={{
            backgroundImage: "url('/Virtual-Assistance.webp')",
          }}
        >
          <div className="absolute inset-0 bg-BlueDark/65"></div>
          <div className="relative z-10 text-white px-6">
            <h1 className="text-5xl font-bold mb-4">
              Your Remote Partner for Success
            </h1>
            <p className=" max-w-3xl mx-auto">
              Access skilled virtual assistants who adapt to your business needs,
              streamline operations, and save you money, all while working remotely.
            </p>
          </div>
        </div>

        {/* Features Section */}
        <section className="py-20 px-6 md:px-12 bg-gray-50">
          <div className="max-w-6xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-bold text-[#194DB1] mb-6">
              Benefits of a Virtual Executive Assistant
            </h2>
            <p className="text-gray-700  leading-relaxed max-w-4xl mx-auto">
              Our virtual executive assistants provide customized support to help
              your business grow, reduce operational costs, and increase efficiency.
            </p>
          </div>

          <div className="grid sm:grid-cols-1 lg:grid-cols-2 gap-10 max-w-6xl mx-auto">
            {assistantFeatures.map((feature, index) => (
              <div
                key={index}
                className="flex flex-col items-start gap-4 p-6 bg-white rounded-2xl shadow-md hover:shadow-xl border border-gray-100 transition-all duration-300"
              >
                <div className="flex items-center gap-3">
                  <FaCheckCircle className="text-[#194DB1] w-6 h-6 flex-shrink-0" />
                  <h3 className="text-2xl font-semibold text-[#194DB1]">
                    {feature.title}
                  </h3>
                </div>
                <p className="text-gray-600 text-lg leading-relaxed text-justify">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
};

export default VirtualAssistant;
