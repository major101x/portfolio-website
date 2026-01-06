import ProjectCard from "@/components/ProjectCard";

export default function Work() {
  const projects = [
    {
      title: "SaaS Dashboard MVP",
      description:
        "Founders struggled with complex analytics. I built a streamlined dashboard visualizing key metrics, increasing user retention by 20%.",
      link: "#",
    },
    {
      title: "E-commerce Starter",
      description:
        "A client needed to validate a niche market quickly. Deployed a fully functional store in 2 weeks, leading to their first 100 sales.",
      link: "#",
    },
    {
      title: "AI Copywritting Tool",
      description:
        "MVP for an AI startup. Focused on a dead-simple interface to minimize friction. Acquired by a competitor 6 months later.",
      link: "#",
    },
    {
      title: "Community Platform",
      description:
        "Built a lightweight community forum for a creator. Replaced a clunky Discord setup, owning the full member experience.",
      link: "#",
    },
  ];

  return (
    <div className="py-8">
      <h1 className="text-3xl font-bold mb-8">Work</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {projects.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </div>
    </div>
  );
}
