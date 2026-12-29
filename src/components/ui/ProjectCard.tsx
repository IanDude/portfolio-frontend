import { Link } from "react-router";
import { Button, Tag, TagGroup } from "rsuite";
import type { ProjectSummary } from "../../types";
import Card from "./Card";
import ImagePlaceholder from "./ImagePlaceholder";

interface ProjectCardProps {
  project: ProjectSummary;
  size?: "large" | "small";
}

const ProjectCard = ({ project, size = "small" }: ProjectCardProps) => {
  const large = size === "large";
  const to = `/projects/${project.slug}`;
  const title = <Link to={to}>{project.title}</Link>;
  return (
    <Card className="mb-4">
      <ImagePlaceholder height={large ? 300 : 130} label="Project screenshot" />
      {large ? <h2 className="mt-3.5">{title}</h2> : <h4 className="mt-3.5">{title}</h4>}
      <p>{project.summary}</p>
      <TagGroup className="mt-3.5">
        {project.stack.map((tech) => (
          <Tag key={tech}>{tech}</Tag>
        ))}
      </TagGroup>
      <Button as={Link} to={to} appearance="link" className="mt-3" aria-label={`View details of ${project.title}`}>
        View details
      </Button>
      <Button as="a" href={project.demoUrl} appearance="link" className="mt-3">
        Live demo
      </Button>
      <Button as="a" href={project.repoUrl} appearance="link" className="mt-3">
        GitHub
      </Button>
    </Card>
  );
};
export default ProjectCard;
