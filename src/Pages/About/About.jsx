import AboutHeader from "./AboutHeader";
import EvaluationSection from "./EvaluationSection";
import MissionVision from "./MissionVision";
import CoreValues from "./CoreValues";
import TeamSection from "./TeamSection";
import ClosingSection from "./ClosingSection";
import SEO from "../../Components/SEO";

const About = () => {
  return (
    <>
      <SEO
        title="About | SCHEDULE SOLUTIONS"
        description="Discover SCHEDULE SOLUTIONS' mission, vision, and core values. Expert BPO team delivering exceptional results for USA & Canada businesses. Learn about our journey and commitment to excellence."
        keywords="about SCHEDULE SOLUTIONS, BPO company Bangladesh, mission vision, core values, BPO team, business process outsourcing"
        url="https://schedulesolutionsbpo.com/about_us"
        image="/Our-Evaluation.webp"
      />

      <main>
        <article>
          <section aria-label="About Header">
            <AboutHeader />
          </section>

          <section aria-label="Our Evaluation">
            <EvaluationSection />
          </section>

          <section aria-label="Mission and Vision">
            <MissionVision />
          </section>

          <section aria-label="Core Values">
            <CoreValues />
          </section>

          <section aria-label="Our Team">
            <TeamSection />
          </section>

          <section aria-label="Closing Message">
            <ClosingSection />
          </section>
        </article>
      </main>
    </>
  );
};

export default About;
