import { TbCurrencyTaka } from "react-icons/tb";
import { NavLink } from "react-router-dom";

const CareerJoin = () => {
  return (
    <div className="flex flex-col items-center justify-center my-8 md:p-8 max-w-7xl mx-auto p-4 gap-5">
      <h2 className="text-xl md:text-2xl lg:text-3xl md:w-2/3 lg:w-3/5 text-center font-bold">
        Join Our Dynamic Team and Shape the Future
      </h2>
      <p className="text-GreenDark max-w-2xl mx-auto text-center">
        Join SCHEDULE SOLUTIONS and be part of a company that values your
        growth, effort, and potential. We welcome both freshers and experienced
        professionals to apply and grow in a supportive environment.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-10 mt-8 w-full">
        {/* Card 1 */}
        <div className="rounded-3xl p-6 bg-gray-200 flex flex-col h-full">
          <p className="flex justify-end">
            <span className="flex items-center border-b border-gray-400 p-1 mb-2 text-sm w-fit">
              <TbCurrencyTaka /> 12,000 - <TbCurrencyTaka /> 18,000
            </span>
          </p>
          <h2 className="text-xl font-medium">
            International Call Center Representative (Lead Generation)
          </h2>
          <h3 className="text-sm py-2">
            - Night Shift (US/Canada Time) - Birulia, Savar, Dhaka (Remote/Office)
          </h3>
          <ul className="px-7 my-3 list-disc flex-grow">
            <li>Experience: 0–6 Months (Freshers Welcome)</li>
            <hr className="my-2 bg-gray-300 border-gray-300" />
            <li>Conduct outbound calls to business owners and decision-makers.</li>
            <hr className="my-2 bg-gray-300 border-gray-300" />
            <li>Generate qualified leads for MCA funding and alternative programs.</li>
            <hr className="my-2 bg-gray-300 border-gray-300" />
            <li>Maintain records of calls and outcomes in CRM.</li>
          </ul>
          <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=schedulesolutions69@gmail.com&su=Applying%20for%20International%20Call%20Center%20Representative%20Position&body=Hello%20Schedule%20Solutions%20Team,%0A%0AI%20am%20interested%20in%20applying%20for%20the%20International%20Call%20Center%20Representative%20position.%20Please%20find%20my%20details%20attached.%0A%0AThank%20you!`}


                        target="_blank" className="mx-auto mt-5 flex uppercase bg-white w-3/4 py-2 rounded-xl justify-center hover:bg-BlueDark hover:text-white transition-colors duration-300 cursor-pointer ">
            Apply Now
          </a >
        </div>

        {/* Card 2 */}
        <div className="rounded-3xl p-6 bg-gray-200 flex flex-col h-full">
          <p className="flex justify-end">
            <span className="flex items-center border-b border-gray-400 p-1 mb-2 text-sm w-fit">
              <TbCurrencyTaka /> 18,000 - <TbCurrencyTaka /> 30,000
            </span>
          </p>
          <h2 className="text-xl font-medium">
            Senior Call Center Specialist (Lead Generation)
          </h2>
          <h3 className="text-sm py-2">
            - Night Shift (US/Canada Time) - Birulia, Savar, Dhaka (Remote/Office)
          </h3>
          <ul className="px-7 my-3 list-disc flex-grow">
            <li>Experience: 2+ Years in Call Center / BPO Operations</li>
            <hr className="my-2 bg-gray-300 border-gray-300" />
            <li>Lead by example and mentor team members.</li>
            <hr className="my-2 bg-gray-300 border-gray-300" />
            <li>Achieve weekly and monthly lead generation targets.</li>
            <hr className="my-2 bg-gray-300 border-gray-300" />
            <li>Represent SCHEDULE SOLUTIONS with professionalism and enthusiasm.</li>
          </ul>
          <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=schedulesolutions69@gmail.com&su=Applying%20for%20Senior%20Call%20Center%20Specialist%20Position&body=Hello%20Schedule%20Solutions%20Team,%0A%0AI%20am%20interested%20in%20applying%20for%20the%20Senior%20Call%20Center%20Specialist%20position.%20Please%20find%20my%20details%20attached.%0A%0AThank%20you!`}

                        target="_blank" className="mx-auto mt-5 flex uppercase bg-white w-3/4 py-2 rounded-xl justify-center hover:bg-BlueDark hover:text-white transition-colors duration-300 cursor-pointer ">
            Apply Now
          </a >
        </div>
      </div>

      <div className="mt-10 text-center text-sm max-w-3xl mx-auto leading-relaxed">
        <p className="mb-2">
          <strong>Requirements:</strong> Excellent English communication skills
          (spoken & listening), strong motivation and willingness to learn,
          ability to work night shifts, and basic computer literacy.
        </p>
        <p className="mb-2">
          <strong>Perks & Benefits:</strong> Training for freshers, performance
          bonuses, incentives, and growth opportunities in sales and operations.
        </p>
        <p className="mt-4">
          📧 Submit Your CV/Resume:{" "}
          <a
            href="mailto:schedulesolutions69@gmail.com"
            className="text-BlueDark underline hover:text-BlueMedium"
          >
            schedulesolutions69@gmail.com
          </a>{" "}
          <br />
          <span className="text-gray-600">
            (Subject: Position Title – Your Name)
          </span>
        </p>
      </div>
    </div>
  );
};

export default CareerJoin;
