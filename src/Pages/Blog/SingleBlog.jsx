import { MdDone } from "react-icons/md";
import { SlCalender } from "react-icons/sl";
import { NavLink, useLoaderData, useParams } from "react-router-dom";
import SEO from "../../Components/SEO";
import StructuredData, { articleSchema, breadcrumbSchema } from "../../Components/StructuredData";

const SingleBlog = () => {
  const datas = useLoaderData();
  const { id } = useParams();
  const data = datas.find((data) => {
    return data.id == id;
  });

  // Create article schema
  const article = articleSchema({
    title: data.title,
    description: data.description,
    image: `https://schedulesolutionsbpo.com${data.image}`,
    author: data.author,
    date: data.date
  });

  // Breadcrumb
  const blogBreadcrumb = breadcrumbSchema([
    { name: "Home", url: "https://schedulesolutionsbpo.com/" },
    { name: "Blog", url: "https://schedulesolutionsbpo.com/blog" },
    { name: data.title, url: `https://schedulesolutionsbpo.com/blog/${data.id}` }
  ]);

  return (
    <>
      <SEO
        title={`${data.title} | SCHEDULE SOLUTIONS Blog`}
        description={data.description}
        keywords={data.keywords.join(", ")}
        url={`https://schedulesolutionsbpo.com/blog/${data.id}`}
        image={data.image}
      />

      {/* Add Structured Data */}
      <StructuredData type="Article" data={article} />
      <StructuredData type="Breadcrumb" data={blogBreadcrumb} />

      <div>
        {/* Top Banner */}
        <section
          className="relative bg-cover bg-center bg-no-repeat text-white py-32"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1950&q=80')",
          }}
        >
          <div className="absolute inset-0 bg-BlueDark/65"></div>
          <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
            <h2 className="text-5xl font-bold font-urbanist mb-4">
              {data.title}
            </h2>
            <h1 className="text-2xl text-SkyBlueDark mt-10 font-semibold">
              SCHEDULE SOLUTIONS Blog
            </h1>
          </div>
        </section>

        {/* Articles + Sidebar Layout */}
        <section className="bg-white py-24">
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-3 gap-14">
            {/* Left: Articles */}
            <div className="lg:col-span-2 space-y-10">
              <img
                src={data.image}
                className="w-full lg:h-120 object-center object-cover"
                alt={data.title}
                loading="lazy"
              />
              <h2 className="text-4xl font-dmSans font-medium">{data.title}</h2>
              <div className="flex flex-col md:flex-row justify-between border-[1px] p-5 border-gray-300 border-dashed">
                <div className="flex items-center gap-3 ">
                  <img
                    src={data.author_img}
                    alt={`${data.author} - SCHEDULE SOLUTIONS`}
                    className="w-15 h-15 rounded-full"
                    loading="lazy"
                  />
                  <div className="">
                    <h2 className="">Authored by</h2>
                    <h3 className="text-xl font-semibold">{data.author}</h3>
                  </div>
                </div>
                <div className="divider lg:divider-horizontal"></div>
                <div className="flex items-center gap-3">
                  <div className="text-2xl p-3 bg-BlueDark text-white rounded-full">
                    <SlCalender />
                  </div>
                  <div className="">
                    <h2 className="">Date Released</h2>
                    <h3 className="text-xl font-semibold">{data.date}</h3>
                  </div>
                </div>
              </div>
              <p className=" [word-spacing:0.3rem] text-justify">
                {data.long_description}
              </p>
              <div className="flex flex-col md:flex-row gap-3 md:gap-30">
                <div className="space-y-3 ">
                  <div className="flex gap-3 ">
                    <div className="bg-BlueDark rounded-full text-white p-1">
                      <MdDone />
                    </div>
                    <h3 className="font-semibold">Customer Support</h3>
                  </div>
                  <div className="flex gap-3">
                    <div className="bg-BlueDark rounded-full text-white p-1">
                      <MdDone />
                    </div>
                    <h3 className="font-semibold">Virtual Assistance</h3>
                  </div>
                  <div className="flex gap-3">
                    <div className="bg-BlueDark rounded-full text-white p-1">
                      <MdDone />
                    </div>
                    <h3 className="font-semibold">Back Office Support</h3>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex gap-3">
                    <div className="bg-BlueDark rounded-full text-white p-1">
                      <MdDone />
                    </div>
                    <h3 className="font-semibold">Digital Marketing</h3>
                  </div>
                  <div className="flex gap-3">
                    <div className="bg-BlueDark rounded-full text-white p-1">
                      <MdDone />
                    </div>
                    <h3 className="font-semibold">Telemarketing & Sales</h3>
                  </div>
                </div>
              </div>
              <p className=" [word-spacing:0.3rem] text-justify">
                {data.conclusion}
              </p>
              <div className="flex items-center gap-2 ">
                <h2 className="text-lg font-medium">Keywords:</h2>
                <ul className="flex gap-2 items-center flex-wrap">
                  {data.keywords.map((li, index) => (
                    <li key={index} className="bg-SkyBlueLight px-2 rounded-field">{li}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right: Sidebar */}
            <aside className="space-y-10">
              {/* About Section */}
              <div className="bg-SkyBlueLight p-6 rounded-2xl shadow-sm">
                <h2 className="text-xl font-semibold text-BlueDark mb-3">
                  About SCHEDULE SOLUTIONS
                </h2>
                <p className="text-gray-700 text-base leading-relaxed">
                  SCHEDULE SOLUTIONS is a business process outsourcing and lead
                  generation company dedicated to providing efficient and
                  cost-effective services for businesses worldwide.
                </p>
              </div>

              {/* Quick Contact */}
              <div className="bg-SkyBlueMedium text-BlueDark p-6 rounded-2xl shadow-sm">
                <h2 className="text-xl font-semibold mb-3">Recent Posts</h2>
                <div className="space-y-4">
                  {datas.slice(2).map((data) => (
                    <NavLink
                      key={data.id}
                      to={`/blog/${data.id}`}
                      className="flex items-center gap-2 text-sm"
                    >
                      <img
                        src={data.image}
                        className="w-25 h-20 object-cover rounded-xl"
                        alt={data.title}
                        loading="lazy"
                      />
                      <div className="space-y-2">
                        <h3 className="text-zinc-800 font-dmSans">
                          {data.title}
                        </h3>
                        <p className="text-gray-500"> {data.date}</p>
                      </div>
                    </NavLink>
                  ))}
                </div>
              </div>

              {/* Tags / Topics */}
              <div className="bg-SkyBlueMedium p-6 rounded-2xl shadow-sm">
                <h2 className="text-xl font-semibold text-BlueDark mb-3">
                  Popular Topics
                </h2>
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

              {/* Quick Contact */}
              <div className="bg-BlueDark text-white p-6 rounded-2xl shadow-sm">
                <h2 className="text-xl font-semibold mb-3">Get in Touch</h2>
                <p className="text-SkyBlueDark mb-1">
                  schedulesolutions69@gmail.com
                </p>
                <p className="text-SkyBlueDark mb-4">+8801700649963</p>
                <NavLink to={'/contact_us'}><button className="bg-GreenMedium px-6 py-2 rounded-lg font-semibold hover:bg-GreenDark transition">
                  Contact Us
                </button></NavLink>
              </div>
            </aside>
          </div>
        </section>
      </div>
    </>
  );
};

export default SingleBlog;