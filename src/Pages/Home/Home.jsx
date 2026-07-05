import Banner from "./Banner";
import AboutusSection from "./AboutusSection";
import OurServices from "./OurServices";
import ProudProjects from "./ProudProjects";
import ExtraSection from "./ExtraSection";
import Stats from "./Stats";
import CustomerReview from "./CustomerReview";
import ExtraBottom from "./ExtraBottom";
import SEO from "../../Components/SEO";
import StructuredData, {
  breadcrumbSchema,
  localBusinessSchema,
  serviceSchema,
} from "../../Components/StructuredData";

const Home = () => {
  // Breadcrumb for homepage
  const homeBreadcrumb = breadcrumbSchema([
    { name: "Home", url: "https://schedulesolutionsbpo.com/" },
  ]);

  return (
    <>
      <SEO
        title="SCHEDULE SOLUTIONS - #1 BPO & MCA Lead Generation Company in Bangladesh | USA & Canada"
        description="Top BPO company for MCA leads, telemarketing & customer support. 320+ clients trust us. Serving USA, Canada & Bangladesh. Free consultation!"
        keywords="SCHEDULE SOLUTIONS, BPO services Bangladesh, MCA leads USA, merchant cash advance leads, lead generation company, telemarketing services, customer support outsourcing, virtual assistant services, call center Bangladesh, business process outsourcing"
        url="https://schedulesolutionsbpo.com"
        image="/Banner.webp"
      />

      {/* Add Structured Data */}
      <StructuredData type="LocalBusiness" data={localBusinessSchema} />
      <StructuredData type="Service" data={serviceSchema} />
      <StructuredData type="Breadcrumb" data={homeBreadcrumb} />

      <main className="bg-SkyBlueMedium font-poppins">
        <article>
          <section aria-label="Hero Banner">
            <Banner />
          </section>
          <section aria-label="About SCHEDULE SOLUTIONS">
            <AboutusSection />
          </section>
          <section aria-label="Our BPO Services">
            <OurServices />
          </section>
          <section aria-label="Proud Projects">
            <ProudProjects />
          </section>
          <section aria-label="Statistics">
            <Stats />
          </section>
          <section aria-label="Why Choose Us">
            <ExtraSection />
          </section>
          <section aria-label="Customer Reviews">
            <CustomerReview />
          </section>
          <section aria-label="Call to Action">
            <ExtraBottom />
          </section>
        </article>
      </main>
    </>
  );
};

export default Home;
