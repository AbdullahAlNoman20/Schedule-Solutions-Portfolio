import {
  FaHeadset,
  FaBuilding,
  FaPhoneAlt,
  FaUserTie,
  FaLaptopCode,
} from "react-icons/fa";

const OurServices = () => {
  return (
    <section className="bg-gray-200 py-20">
      <div className="max-w-7xl mx-auto  px-6 ">
        <h2 className="text-5xl font-urbanist font-bold text-center mb-14 text-gray-900">
          Our Services
        </h2>
        {/* first colorm  */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-10">
          <div className="bg-white hover:bg-BlueDark duration-300 hover:text-white text-center rounded-2xl shadow-md border border-gray-200 p-8 flex flex-col justify-center items-center min-h-[280px] space-y-5">
            <div className="bg-SkyBlueLight p-3 rounded-full h-fit">
              <FaHeadset className="text-2xl text-BlueDark" />
            </div>
            <h3 className="text-3xl font-semibold font-urbanist mb-3">
              Customer Support
            </h3>
            <p className=" text-lg text-center [word-spacing:0.3rem] leading-relaxed">
              Our expert support team ensures clients get the most efficient use
              of our solutions with continuous guidance and technical assistance
              help that enhances performance every step of the way.
            </p>
          </div>
          <div className="bg-white hover:bg-BlueDark duration-300 hover:text-white rounded-2xl shadow-md border border-gray-200 p-8 flex flex-col justify-center items-center min-h-[280px] space-y-5">
            <div className="bg-SkyBlueLight p-3 rounded-full h-fit">
              <FaUserTie className="text-2xl text-BlueDark " />
            </div>
            <h3 className="text-3xl font-semibold font-urbanist text-center mb-3">
              Back Office Support
            </h3>
            <p className=" text-lg text-center [word-spacing:0.3rem] leading-relaxed">
              Our back-office support team delivers efficient, behind-the-scenes
              solutions that keep your business running seamlessly—optimizing
              processes, ensuring accuracy, and enhancing the overall customer
              experience.
            </p>
          </div>
          <div className="bg-white hover:bg-BlueDark duration-300 hover:text-white rounded-2xl shadow-md border border-gray-200 p-8 flex flex-col justify-center items-center min-h-[280px] space-y-5">
            <div className="bg-SkyBlueLight p-3 rounded-full h-fit">
              <FaBuilding className="text-2xl text-BlueDark " />
            </div>
            <h3 className="text-3xl font-semibold font-urbanist mb-3 text-center">
              Telemarketing Services
            </h3>
            <p className=" text-lg text-center [word-spacing:0.3rem] leading-relaxed">
              Our telemarketing services connect your business with potential
              customers through results-driven conversations—leveraging our
              skilled sales experts to generate leads, build trust, and turn
              opportunities into measurable results.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 justify-center  gap-10">
          <div className="bg-white hover:bg-BlueDark duration-300 hover:text-white rounded-2xl shadow-md border border-gray-200 p-8 flex flex-col justify-center items-center min-h-[280px] space-y-5">
            <div className="bg-SkyBlueLight p-3 rounded-full h-fit">
              <FaLaptopCode className="text-2xl text-BlueDark " />
            </div>
            <h3 className="text-3xl font-semibold font-urbanist mb-3">
              Virtual Assistance{" "}
            </h3>
            <p className=" text-lg text-center [word-spacing:0.3rem] leading-relaxed">
              Our virtual assistant services provide skilled remote
              professionals who deliver reliable administrative and operational
              support. From managing emails and scheduling appointments to
              handling calls and daily tasks, our virtual assistants help
              businesses save time, stay organized, and maintain seamless
              productivity—all without the overhead of in-house staff.
            </p>
          </div>
          <div className="bg-white hover:bg-BlueDark duration-300 hover:text-white rounded-2xl shadow-md border border-gray-200 p-8 flex flex-col justify-center items-center min-h-[280px] space-y-5">
            <div className="bg-SkyBlueLight p-3 rounded-full h-fit">
              <FaPhoneAlt className="text-2xl text-BlueDark " />
            </div>
            <h3 className="text-3xl font-semibold font-urbanist mb-3">
              Digital Marketing Support
            </h3>
            <p className=" text-lg text-center [word-spacing:0.3rem]  leading-relaxed">
              Our digital marketing services leverage the power of the Internet
              and modern technologies to promote your products and services
              effectively. From social media and email campaigns to SEO and paid
              advertising, we utilize every channel to enhance your online
              presence. Our dedicated team works collaboratively toward a shared
              goal—helping your business achieve measurable growth and longterm
              success.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurServices;
