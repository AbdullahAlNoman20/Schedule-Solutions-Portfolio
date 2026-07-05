import { FaLinkedin } from "react-icons/fa";
import { MdOutlineMail } from "react-icons/md";
import { FaXTwitter, FaSquareFacebook } from "react-icons/fa6";

const TeamSection = () => {
  const teamMembers = [
    {
      name: "MD. EMON",
      address:"SAVAR, DHAKA, BANGLADESH 1340",
      position: "CEO | Founder of SCHEDULE SOLUTIONS ",
      bio: "“Systems over hustle.” We build and deploy Elite Lead Generation and Expert Telemarketing infrastructures for US & Canadian Fintech companies ready to scale with precision. We don’t work with everyone—only with operators who value control, performance, and predictable growth. Selective. Scalable.",
      image: "/MD-EMON.webp",
      social: {
        linkedin: "https://www.linkedin.com/in/md-emon-b069b6398",
        gmail: "ceo.schedule.bpo@gmail.com",
        twitter: "https://x.com/MDEMON490478?",
        facebook:
          "https://www.facebook.com/saymonsultan.emon.5?rdid=LGm9Rg1IPWrqnMNr&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1b4hRoniwW%2F#",
      },
    },
    {
      name: "KAZI SHAHADAT HOSSAIN",
      address:"PALLABI, DHAKA, BANGLADESH 1216",
      position: "Business Development Manager ",
      bio: "Expert in bridging the gap between cold data and warm partnerships. At SCHEDULE SOLUTIONS, I design strategic marketing frameworks that fuel our partners' growth. By focusing on Systems over Hustle, I ensure that every lead is an opportunity and every partnership is built on a foundation of scalable success.",
      image: "/kazi.webp",
      social: {
        linkedin: "https://www.linkedin.com/in/kazi-shahadat-hossain-29165b57",
        gmail: "hossain.k0523@gmail.com",
        twitter: "https://www.instagram.com/shawon__khalifa",
        facebook:
          "https://www.facebook.com/share/18jjVn4tze/",
      },
    },
    {
      name: "ANGIE HUTCHINS",
      address:"MIAMI, FL, USA ",
      position: "Strategic Operations & Media Tech Architect",
      bio: " Designing the infrastructure for the next Quantum Leap. I bridge the gap between complex lead flow and strategic funding operations. From CRM optimization to advanced data scoring, I build the engines at SCHEDULE SOLUTIONS that turn raw prospects into scalable assets. Built for precision. Driven by data.",
      image: "/angia.webp",
      social: {
        linkedin: "https://www.instagram.com/shawon__khalifa",
        gmail: "fastbizfunding305@gmail.com",
        twitter: "https://www.instagram.com/shawon__khalifa",
        facebook:
          "https://www.facebook.com/share/18jjVn4tze/",
      },
    },
  ];

  return (
    <div className="flex flex-col items-center justify-center  bg-gray-50 p-4 gap-5">
      <h2 className="uppercase tracking-wider flex gap-2 items-center border-black/30 px-2  ">
        <span>
          <img
            className="w-5"
            src="/favicon.png"
            alt="Life at SCHEDULE SOLUTIONS office – innovative tech company in Bangladesh"
          />
        </span>
        Meet our team
      </h2>
      <h2 className="text-xl md:text-2xl lg:text-3xl  md:w-2/3 lg:w-1/3 text-center font-bold">
        Dedicated <span className="text-BlueDark">Professionals </span>Driving
        <br /> Your Success.
      </h2>
      <p className="text-GreenDark  max-w-2xl mx-auto text-center">
        Our experienced team combines expertise and passion to deliver
        exceptional results for every client.
      </p>

      {/* team */}
      <div className=" bg-gray-50 p-8 flex items-center  justify-center">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 px-2 md:px-[5vw] lg:px-[10vw] mx-auto">
          {teamMembers.map((member, index) => (
            <div key={index} className="group relative w-full">
              {/* Cyan border background that shows on hover - with rotation */}
              <div className="absolute inset-0 bg-gradient-to-br from-GreenDark to-BlueLight rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-105 rotate-5"></div>

              {/* Main Card */}
              <div className="relative bg-gray-100 rounded-3xl overflow-hidden shadow-lg transition-all duration-500 transform group-hover:scale-105">
                {/* Image Container */}
                <div className="relative overflow-hidden bg-gray-200 h-120">
                  <img
                    src={member.image}
                    alt="Team Member of SCHEDULE SOLUTIONS"
                    className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110"
                    loading="lazy"
                  />

                  {/* Dark overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-b from-gray-900/60 via-gray-900/70 to-gray-900/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  {/* Social Icons - appear on hover */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <div className="flex gap-3 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                      <a
                        href={member.social.linkedin}
                        target="_blank"
                        className="w-12 h-12 bg-gray-700 hover:bg-blue-600 rounded-full flex items-center justify-center text-white transition-all duration-300 hover:scale-110"
                      >
                        <FaLinkedin size={20} />
                      </a>

                      <a
                        href={`https://mail.google.com/mail/?view=cm&fs=1&to=${member.social.gmail}&su=I%20want%20to%20connect%20with%20you&body=Hello%20there`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 bg-gray-700 hover:bg-red-500 rounded-full flex items-center justify-center text-white transition-all duration-300 hover:scale-110"
                      >
                        <MdOutlineMail size={20} />
                      </a>
                      <a
                        href={member.social.twitter}
                        target="_blank"
                        className="w-12 h-12 bg-gray-700 hover:bg-black rounded-full flex items-center justify-center text-white transition-all duration-300 hover:scale-110"
                      >
                        <FaXTwitter size={20} />
                      </a>
                      <a
                        href={member.social.facebook}
                        target="_blank"
                        className="w-12 h-12 bg-gray-700 hover:bg-blue-800 rounded-full flex items-center justify-center text-white transition-all duration-300 hover:scale-110"
                      >
                        <FaSquareFacebook size={20} />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Info Section */}
                <div className="bg-gray-100 p-6  text-center relative">
                  <div className="flex items-center justify-between">
                    <div className="text-center  w-full">
                      <h3 className="text-xl font-bold text-gray-900 mb-1">
                        {member.name}
                      </h3>
                      <p className="text-gray-700  text-">{member.position}</p>
                      <p className="text-gray-400 text-sm mt-1">{member.address}</p>
                      <p className="text-gray-400 mt-5 text-sm line-clamp-">{member.bio}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <p className="text-GreenDark  max-w-2xl mx-auto text-center">
        We believe that success comes from teamwork, expertise, and a commitment
        to delivering value with every conversation.
      </p>
    </div>
  );
};

export default TeamSection;
