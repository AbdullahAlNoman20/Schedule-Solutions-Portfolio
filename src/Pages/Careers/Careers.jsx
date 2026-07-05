import SEO from "../../Components/SEO";
import CareerHeading from "./CareerHeading";
import CareerIntro from "./CareerIntro";
import CareerJoin from "./CareerJoin";

const Careers = () => {
  return (
    <>
      <SEO
        title="Careers at SCHEDULE SOLUTIONS - Join Our BPO Team"
        description="Join the SCHEDULE SOLUTIONS family and take your career to the next level. Hiring International Call Center Representatives and Senior Specialists. Night shift positions available. Apply now!"
        keywords="BPO jobs, call center careers, international call center jobs, night shift jobs Bangladesh, customer service careers, telemarketing jobs"
        url="https://schedulesolutionsbpo.com/career"
        image="/Join-Our-Team-at-Schedule-Solutions-(BPO).webp"
      />
      <main>
        <CareerHeading></CareerHeading>

        <CareerIntro></CareerIntro>
        <CareerJoin></CareerJoin>
      </main>
    </>
  );
};

export default Careers;
