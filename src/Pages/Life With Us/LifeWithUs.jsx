
import SEO from "../../Components/SEO";

const LifeWithUs = () => {
  return (
    <>
      <SEO
        title="Life at SCHEDULE SOLUTIONS - Culture, Growth & Excellence"
        description="Experience a great workplace that drives exceptional results. Collaborative environment, comprehensive training, mentorship programs, team-building activities. Join our BPO family today!"
        keywords="life at SCHEDULE SOLUTIONS, BPO company culture, work environment, employee benefits, team collaboration, career growth"
        url="https://schedulesolutionsbpo.com/life_with_us"
        image="/Life-at-Schedule-Solutions.webp"
      />
      <main className="font-poppins text-gray-800">
        {/* Banner Section */}
        <section
          className="relative h-[55vh] bg-cover bg-center flex items-center justify-center"
          style={{
            backgroundImage: "url('/2.webp')",
          }}
        >
          <div className="absolute inset-0 bg-[#194DB1]/70"></div>
          <h1 className="relative text-4xl md:text-5xl font-semibold text-white text-center">
            Our Solutions to Drive Your Success
          </h1>
        </section>

        {/* Content Section */}
        <section className="bg-[#dcf7f9]  border-t-4 border-[#194DB1] px-6 md:px-[7vw] py-12">
          <div className="flex flex-col my-[6vw] md:flex-row gap-10 px-[10vw] ">
            <div className="flex-1 ">
              <img src="/Life With Us.webp" className="rounded-2xl" alt="" />
            </div>
            <div className="flex-1">
              <p className="mb-6 text-lg  mt- ">
                At <span className="font-semibold">SCHEDULE SOLUTIONS</span>, we
                know that a great workplace drives exceptional results. Our team
                thrives in a collaborative, fast-paced environment where innovation,
                growth, and excellence are encouraged every day. From comprehensive
                training and mentorship programs to team-building activities and
                flexible work options, we cultivate a culture where every employee
                feels valued, supported, and inspired to excel.
              </p>
              <p className="text-lg  mt-6">
                Here, your ideas are heard, your growth is nurtured, and your
                contributions directly impact our clients’ success. Life at Schedule
                Solutions is more than just work—it’s about learning, growing, and
                achieving together.
              </p>
            </div>
          </div>

        </section>

        {/* Highlights Section */}
        <section className="py-16 px-6 md:px-20 bg-white flex flex-wrap justify-center gap-6">
          <div className="bg-[#c4f2f5] border-l-8 border-[#54B243] rounded-2xl p-6 md:w-1/4 w-full hover:bg-[#89e5ea] transition-all">
            <h3 className="text-[#194DB1] text-xl font-semibold mb-3">
              Growth
            </h3>
            <p className="text-gray-700 text-base">
              We provide training, mentorship, and growth paths that help you
              unlock your full potential.
            </p>
          </div>

          <div className="bg-[#c4f2f5] border-l-8 border-[#54B243] rounded-2xl p-6 md:w-1/4 w-full hover:bg-[#89e5ea] transition-all">
            <h3 className="text-[#194DB1] text-xl font-semibold mb-3">
              Collaboration
            </h3>
            <p className="text-gray-700 text-base">
              Our culture thrives on teamwork and open communication where
              everyone’s voice matters.
            </p>
          </div>

          <div className="bg-[#c4f2f5] border-l-8 border-[#54B243] rounded-2xl p-6 md:w-1/4 w-full hover:bg-[#89e5ea] transition-all">
            <h3 className="text-[#194DB1] text-xl font-semibold mb-3">
              Innovation
            </h3>
            <p className="text-gray-700 text-base">
              We embrace creativity and technology to deliver smarter and more
              efficient business solutions.
            </p>
          </div>
        </section>
      </main>
    </>
  );
};

export default LifeWithUs;
