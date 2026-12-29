import { Link } from "react-router";
import { Button, Panel, Tag, TagGroup } from "rsuite";
import type { ProjectSummary } from "../../types";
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
    <Panel bordered className="card mb">
      <ImagePlaceholder height={large ? 300 : 130} label="Project screenshot" />
      {large ? <h2 className="mt">{title}</h2> : <h4 className="mt">{title}</h4>}
      <p>{project.summary}</p>
      <TagGroup className="mt">
        {project.stack.map((tech) => (
          <Tag key={tech}>{tech}</Tag>
        ))}
      </TagGroup>
      <Button as={Link} to={to} appearance="link" aria-label={`View details of ${project.title}`}>
        View details
      </Button>
      <Button as="a" href={project.demoUrl} appearance="link">
        Live demo
      </Button>
      <Button as="a" href={project.repoUrl} appearance="link">
        GitHub
      </Button>
    </Panel>
  );
};
export default ProjectCard;
