interface ProjectProps {
  title: string;
  description: string;
  link: string;
}

export default function ProjectCard({
  title,
  description,
  link,
}: ProjectProps) {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="block group p-4 border border-gray-200 rounded-lg hover:border-gray-400 transition-colors"
    >
      <div className="aspect-video bg-gray-100 rounded-md mb-4 flex items-center justify-center text-gray-400 font-medium">
        Screenshot
      </div>
      <h3 className="text-lg font-bold mb-2 group-hover:text-accent transition-colors">
        {title}
      </h3>
      <p className="text-text-secondary text-sm leading-relaxed">
        {description}
      </p>
    </a>
  );
}
