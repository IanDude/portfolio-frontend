import { Link, useLoaderData } from "react-router";
import { Button, Tag, TagGroup } from "rsuite";
import PageMeta from "../components/common/PageMeta";
import ArticleNav from "../components/ui/ArticleNav";
import ArticleSections from "../components/ui/ArticleSections";
import ImagePlaceholder from "../components/ui/ImagePlaceholder";
import type { loadProject } from "../loaders";
import { projectPage } from "../site";
import type { ProjectSummary } from "../types";
import NotFound from "./NotFound";

const target = (label: string, project?: ProjectSummary) =>
  project && { to: `/projects/${project.slug}`, title: project.title, label };

const ProjectPage: React.FC = () => {
  const { project, all } = useLoaderData<typeof loadProject>();
  if (!project) return <NotFound />;
  const index = all.findIndex((p) => p.slug === project.slug);

  return (
    <>
      <PageMeta {...projectPage(project)} />
      <article className="wrap post">
        <Link to="/projects">← All projects</Link>
        <small className="lbl mt">{project.category}</small>
        <h1>{project.title}</h1>
        <p className="lead">{project.summary}</p>
        <Button appearance="primary" as="a" href={project.demoUrl}>
          Live demo
        </Button>{" "}
        <Button as="a" href={project.repoUrl}>
          GitHub
        </Button>
        <dl className="facts">
          <div>
            <dt className="lbl">My role</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt className="lbl">Timeline</dt>
            <dd>{project.timeline}</dd>
          </div>
          <div>
            <dt className="lbl">Stack</dt>
            <dd>
              <TagGroup>
                {project.stack.map((tech) => (
                  <Tag key={tech}>{tech}</Tag>
                ))}
              </TagGroup>
            </dd>
          </div>
        </dl>
        <ImagePlaceholder height={340} label="Project screenshot" />
        <ArticleSections sections={project.sections} />
        <ArticleNav
          label="More projects"
          previous={target("Previous", all[index - 1])}
          next={target("Next", all[index + 1])}
        />
      </article>
    </>
  );
};
export default ProjectPage;
