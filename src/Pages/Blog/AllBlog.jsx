import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import SEO from "../../Components/SEO";

const AllBlog = () => {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    fetch("/Blog.json")
      .then((res) => res.json())
      .then((data) => setArticles(data))
      .catch((err) => console.error("Error loading blog data:", err));
  }, []);

  const featured = articles[0];
  const others = articles.slice(1);

  return (
    <>
      <SEO
        title="Knowledge Hub | SCHEDULE SOLUTIONS"
        description="Read expert articles on MCA leads, call center outsourcing, customer experience, and telemarketing strategies. Stay updated with latest BPO industry trends and tips."
        keywords="BPO blog, MCA leads tips, telemarketing strategies, customer service, call center outsourcing, lead generation guide"
        url="https://schedulesolutionsbpo.com/blog"
        image="/Knowledge-Hub.webp"
      />
      <div>
        {/* Top Banner */}
        <section
          className="relative flex items-center bg-cover bg-center bg-no-repeat text-white h-[60vh] py-32"
          style={{
            backgroundImage: "url('/Knowledge-Hub.webp')",
          }}
        >
          <img
            src="/Knowledge-Hub.webp"
            alt="Knowledge Hub banner showing business professionals"
            className="absolute inset-0 w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-BlueDark/70"></div>
          <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
            <h2 className="text-5xl font-bold font-urbanist mb-4">
              Knowledge Hub
            </h2>
            <h1 className="text-2xl text-SkyBlueDark font-semibold">
              SCHEDULE SOLUTIONS Blog
            </h1>
          </div>
        </section>

        {/* Featured Article Section */}
        {featured && (
          <section className="bg-SkyBlueLight py-20">
            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
              <img
                src={featured.image}
                alt={featured.title}
                className="w-full h-[420px] object-cover rounded-2xl shadow-md"
                loading="lazy"

              />
              <div>
                <h2 className="text-3xl font-semibold text-BlueDark mb-4">
                  {featured.title}
                </h2>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  {featured.description}
                </p>
                <NavLink to={`/blog/${featured.id}`}>
                  <button className="px-6 py-3 bg-BlueDark text-white font-semibold rounded-lg hover:bg-GreenMedium transition-all duration-300">
                    Read Full Article
                  </button>
                </NavLink>
              </div>
            </div>
          </section>
        )}

        {/* Articles + Sidebar Layout */}
        <section className="bg-white py-24">
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-3 gap-14">
            {/* Left: Articles */}
            <div className="lg:col-span-2 space-y-10">
              <h3 className="text-3xl font-semibold text-BlueDark mb-6 border-l-4 border-GreenMedium pl-4">
                Featured Articles
              </h3>

              {others.map((article) => (
                <div
                  key={article.id}
                  className="grid md:grid-cols-3 gap-8 items-center border-b border-gray-200 pb-8 hover:shadow-md rounded-xl p-4 transition-all"
                >
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-48 object-cover rounded-lg md:col-span-1"
                    loading="lazy"
                  />
                  <div className="md:col-span-2">
                    <h4 className="text-2xl font-semibold text-BlueDark mb-2 hover:text-GreenMedium transition">
                      {article.title}
                    </h4>
                    <p className="text-gray-700 mb-4">{article.description}</p>
                    <NavLink to={`/blog/${article.id}`}>
                      <button className="text-BlueDark font-semibold hover:text-GreenMedium">
                        Read More →
                      </button>
                    </NavLink>

                  </div>
                </div>
              ))}
            </div>

            {/* Right: Sidebar */}
            <aside className="space-y-10">
              {/* About Section */}
              <div className="bg-SkyBlueLight p-6 rounded-2xl shadow-sm">
                <h4 className="text-xl font-semibold text-BlueDark mb-3">
                About SCHEDULE SOLUTIONS
                </h4>
                <p className="text-gray-700 text-base leading-relaxed">
                  SCHEDULE SOLUTIONS is a business process outsourcing and lead
                  generation company dedicated to providing efficient and
                  cost-effective services for businesses worldwide.
                </p>
              </div>

              {/* Quick Contact */}
              <div className="bg-BlueDark text-white p-6 rounded-2xl shadow-sm">
                <h4 className="text-xl font-semibold mb-3">Get in Touch</h4>
                <p className="text-SkyBlueDark mb-1">
                  schedulesolutions69@gmail.com
                </p>
                <p className="text-SkyBlueDark mb-4">+8801700649963</p>
                <NavLink to={'/contact_us'}><button className="bg-GreenMedium px-6 py-2 rounded-lg font-semibold hover:bg-GreenDark transition">
                  Contact Us
                </button></NavLink>
              </div>

              {/* Tags / Topics */}
              <div className="bg-SkyBlueMedium p-6 rounded-2xl shadow-sm">
                <h4 className="text-xl font-semibold text-BlueDark mb-3">
                  Popular Topics
                </h4>
                <div className="flex flex-wrap gap-2">
                  {[
                    "MCA Leads",
                    "BPO Services",
                    "Business Growth",
                    "Lead Generation",
                    "Customer Experience",
                  ].map((tag, index) => (
                    <span
                      key={index}
                      className="bg-white text-BlueDark px-3 py-1 text-sm font-medium rounded-full border border-BlueLight hover:bg-BlueLight transition"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </section>
      </div>
    </>
  );
};

export default AllBlog;
