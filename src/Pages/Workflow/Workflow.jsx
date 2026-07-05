import {
  FaUsersCog,
  FaProjectDiagram,
  FaCogs,
  FaHandshake,
  FaSyncAlt,
} from "react-icons/fa";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import TopHeading from "./TopHeading";
import SEO from "../../Components/SEO";

const Workflow = () => {
  useGSAP(() => {
    gsap.to(".dash-animate", {
      strokeDashoffset: -500,
      duration: 10,
      ease: "linear",
      repeat: -1,
    });
    gsap.to(".dash-animate-left", {
      strokeDashoffset: 500,
      duration: 10,
      ease: "linear",
      repeat: -1,
    });
  });

  return (
    <>
      <SEO
        title="How We Deliver Excellence - Our Workflow & Process | SCHEDULE SOLUTIONS"
        description="Discover SCHEDULE SOLUTIONS' approach to delivering cost-effective, dependable BPO solutions. Learn about our skilled team, streamlined processes, cutting-edge technology, and client-centric approach."
        keywords="BPO workflow, operational excellence, business process optimization, delivery process, quality assurance"
        url="https://schedulesolutionsbpo.com/how_we_deliver_excellence"
        image="/How-We-Deliver-Excellence.webp"
      />
      <main>
        {/*Banner Section*/}
        <section
          className="relative bg-cover bg-center bg-no-repeat text-white pb-20 pt-44 md:py-44"
          style={{
            backgroundImage: "url('/How-We-Deliver-Excellence.webp')",
            contentVisibility: 'auto'
          }}
          role="img"
          aria-label="How We Deliver Excellence banner"
        >
          <div className="absolute inset-0 bg-BlueDark/65"></div>
          <div className="relative z-10 max-w-5xl mx-auto text-center px-6">
            <h1 className="text-3xl md:text-5xl font-urbanist font-bold mb-6">
              How We Deliver Excellence
            </h1>
            <h3 className="md:text-2xl font-semibold text-SkyBlueDark mb-6">
              Our Approach to Delivering Solutions
            </h3>
            <p className="md:text-lg md:leading-relaxed md:tracking-wider text-gray-100">
              We focus on creating solutions that are cost-effective,
              dependable, and truly valuable for your business. Every service we
              provide is designed to meet your needs efficiently while ensuring
              longterm benefits and measurable results
            </p>
          </div>
        </section>
        <TopHeading />

        {/*Approach Cards Section*/}
        <section className="bg-SkyBlueLight py-32">
          <div className="max-w-7xl mx-auto px-2 grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-0">
            {/* Row 1 */}
            <div className="bg-white box hover:bg-BlueDark hover:text-white duration-300 rounded-2xl shadow-md border border-gray-200 p-8 md:p-10 flex flex-col justify-center items-center text-center space-y-5 group">
              <div className="bg-SkyBlueMedium p-3 rounded-full" aria-hidden="true">
                <FaUsersCog className="text-3xl text-BlueDark group-hover:text-white" />
              </div>
              <h3 className="text-xl md:text-2xl font-semibold font-urbanist">
                Skilled & Dedicated Team
              </h3>
              <p className="text-base md:text-lg leading-relaxed">
                Our experts are trained to understand your business needs,
                engage with prospects effectively, and handle tasks efficiently.
                From lead generation and telemarketing to virtual assistance and
                back-office support, we ensure every interaction adds value.
              </p>
            </div>
            <div className="hidden md:flex">
              <div className="rounded-r-2xl w-1/2 h-1/2 self-end rounded-b-none p-10 flex items-center justify-center relative">
                <svg
                  className="absolute inset-0 opacity-70 w-full h-full pointer-events-none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <line
                    x1="0"
                    y1="0"
                    x2="100%"
                    y2="0"
                    stroke="#194DB1"
                    strokeWidth="5"
                    strokeDasharray="10 10"
                    className="dash-animate"
                  />
                  <line
                    x1="100%"
                    y1="0"
                    x2="100%"
                    y2="100%"
                    stroke="#194DB1"
                    strokeWidth="5"
                    strokeDasharray="10 10"
                    className="dash-animate"
                  />
                </svg>
              </div>
            </div>

            {/* Row 2 */}
            <div className="hidden md:flex justify-end">
              <div className="rounded-r-2xl w-1/2 h-1/2 self-end rounded-b-none p-10 relative">
                <svg
                  className="absolute inset-0 opacity-70 w-full h-full pointer-events-none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <line
                    x1="0"
                    y1="0"
                    x2="100%"
                    y2="0"
                    stroke="#194DB1"
                    strokeWidth="5"
                    strokeDasharray="10 10"
                    className="dash-animate-left"
                  />
                  <line
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="100%"
                    stroke="#194DB1"
                    strokeWidth="5"
                    strokeDasharray="10 10"
                    className="dash-animate"
                  />
                </svg>
              </div>
            </div>

            <div className="bg-white hover:bg-BlueDark hover:text-white duration-300 rounded-2xl shadow-md border border-gray-200 p-8 md:p-10 flex flex-col justify-center items-center text-center space-y-5 group">
              <div className="bg-SkyBlueMedium p-3 rounded-full" aria-hidden="true">
                <FaProjectDiagram className="text-3xl text-BlueDark group-hover:text-white" />
              </div>
              <h3 className="text-xl md:text-2xl font-semibold font-urbanist">
                Streamlined Processes
              </h3>
              <p className="text-base md:text-lg leading-relaxed">
                We implement clear, structured workflows across all services.
                This reduces errors, improves efficiency, and guarantees
                consistent quality. By optimizing every step—from planning to
                delivery—we ensure smooth operations for your business
              </p>
            </div>

            {/* Row 3 */}
            <div className="bg-white hover:bg-BlueDark hover:text-white duration-300 rounded-2xl shadow-md border border-gray-200 p-8 md:p-10 flex flex-col justify-center items-center text-center space-y-5 group">
              <div className="bg-SkyBlueMedium p-3 rounded-full" aria-hidden="true">
                <FaCogs className="text-3xl text-BlueDark group-hover:text-white" />
              </div>
              <h3 className="text-xl md:text-2xl font-semibold font-urbanist">
                Cutting-Edge Technology
              </h3>
              <p className="text-base md:text-lg leading-relaxed">
                Leveraging advanced tools and secure global infrastructure, we
                enhance productivity, maintain data accuracy, and deliver timely
                results. Technology supports our team to work smarter, not
                harder, for your success
              </p>
            </div>
            <div className="hidden md:flex">
              <div className="rounded-r-2xl w-1/2 h-1/2 self-end rounded-b-none p-10 flex items-center justify-center relative">
                <svg
                  className="absolute inset-0 opacity-70 w-full h-full pointer-events-none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <line
                    x1="0"
                    y1="0"
                    x2="100%"
                    y2="0"
                    stroke="#194DB1"
                    strokeWidth="5"
                    strokeDasharray="10 10"
                    className="dash-animate"
                  />
                  <line
                    x1="100%"
                    y1="0"
                    x2="100%"
                    y2="100%"
                    stroke="#194DB1"
                    strokeWidth="5"
                    strokeDasharray="10 10"
                    className="dash-animate"
                  />
                </svg>
              </div>
            </div>

            {/* Row 4 */}
            <div className="hidden md:flex justify-end">
              <div className="rounded-r-2xl w-1/2 h-1/2 self-end rounded-b-none p-10 relative">
                <svg
                  className="absolute inset-0 opacity-70 w-full h-full pointer-events-none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <line
                    x1="0"
                    y1="0"
                    x2="100%"
                    y2="0"
                    stroke="#194DB1"
                    strokeWidth="5"
                    strokeDasharray="10 10"
                    className="dash-animate-left"
                  />
                  <line
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="100%"
                    stroke="#194DB1"
                    strokeWidth="5"
                    strokeDasharray="10 10"
                    className="dash-animate"
                  />
                </svg>
              </div>
            </div>

            <div className="bg-white hover:bg-BlueDark hover:text-white duration-300 rounded-2xl shadow-md border border-gray-200 p-8 md:p-10 flex flex-col justify-center items-center text-center space-y-5 group">
              <div className="bg-SkyBlueMedium p-3 rounded-full" aria-hidden="true">
                <FaHandshake className="text-3xl text-BlueDark group-hover:text-white" />
              </div>
              <h3 className="text-xl md:text-2xl font-semibold font-urbanist">
                Client-Centric Approach
              </h3>
              <p className="text-base md:text-lg leading-relaxed">
                We treat your business as our own. Our solutions are tailored to
                meet your unique requirements, and our transparent communication
                ensures you're always informed and confident in the results we
                deliver
              </p>
            </div>

            {/* Row 5 */}
            <div className="bg-white hover:bg-BlueDark hover:text-white duration-300 rounded-2xl shadow-md border border-gray-200 p-8 md:p-10 flex flex-col justify-center items-center text-center space-y-5 group">
              <div className="bg-SkyBlueMedium p-3 rounded-full" aria-hidden="true">
                <FaSyncAlt className="text-3xl text-BlueDark group-hover:text-white" />
              </div>
              <h3 className="text-xl md:text-2xl font-semibold font-urbanist">
                Continuous Improvement
              </h3>
              <p className="text-base md:text-lg leading-relaxed">
                Operational excellence is at the heart of what we do. We
                continuously analyze, refine, and improve our processes to
                deliver greater efficiency, higher quality, and superior
                outcomes for our clients.
              </p>
            </div>
          </div>
        </section>

        {/*CTA Section*/}
        <section
          className="relative bg-cover bg-center bg-no-repeat text-white py-20 md:py-32"
          style={{
            backgroundImage: "url('/telimarketing.webp')",
          }}
          role="img"
          aria-label="Contact us background"
        >
          <div className="absolute inset-0 bg-BlueDark/75"></div>
          <div className="relative z-10 max-w-3xl mx-auto text-center px-6">
            <p className="text-lg md:text-2xl uppercase tracking-widest text-SkyBlueDark mb-4">
              don't wait any longer
            </p>
            <h2 className="text-2xl md:text-5xl font-bold font-urbanist mb-4">
              Open To Business Collaboration
            </h2>
            <p className="text-lg mb-8 text-gray-200">Feel Free To Call Us</p>
            <div className="md:text-xl space-y-2">
              <p>
                <span className="text-SkyBlueDark">Email:</span>{" "}
                <a
                  href="mailto:schedulesolutions69@gmail.com"
                  className="hover:underline"
                  aria-label="Email SCHEDULE SOLUTIONS"
                >
                  schedulesolutions69@gmail.com
                </a>
              </p>
              <p>
                <span className="text-SkyBlueDark">Phone:</span>{" "}
                <a
                  href="tel:+8801700649963"
                  className="hover:underline"
                  aria-label="Call SCHEDULE SOLUTIONS"
                >
                  +8801700649963
                </a>
              </p>
            </div>
          </div>
        </section>


      </main>
    </>
  );
};

export default Workflow;