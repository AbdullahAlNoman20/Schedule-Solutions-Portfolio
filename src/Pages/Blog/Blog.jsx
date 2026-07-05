import AllBlog from "./AllBlog";
import SEO from "../../Components/SEO";

const Blog = () => {
  return (
    <>
      <SEO
        title="Knowledge Hub | SCHEDULE SOLUTIONS"
        description="Read expert articles on MCA leads, call center outsourcing, customer experience, and telemarketing strategies. Stay updated with latest BPO industry trends and tips."
        keywords="BPO blog, MCA leads tips, telemarketing strategies, customer service, call center outsourcing, lead generation guide"
        url="https://schedulesolutionsbpo.com/blog"
        image="/Knowledge-Hub.webp"
      />
      <main>
        <article>
          <section aria-label="SCHEDULE SOLUTIONS Blog">
            <AllBlog />
          </section>
        </article>
      </main>
    </>
  );
};

export default Blog;
