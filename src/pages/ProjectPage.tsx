import { Link, useLoaderData } from "react-router";
import { Button, Tag, TagGroup } from "rsuite";
import PageMeta from "../components/common/PageMeta";
import ArticleNav from "../components/ui/ArticleNav";
import ArticleSections from "../components/ui/ArticleSections";
import ImagePlaceholder from "../components/ui/ImagePlaceholder";
import Label from "../components/ui/Label";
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
      <article className="mx-auto w-full max-w-3xl px-6 py-12">
        <Link to="/projects">← All projects</Link>
        <Label className="mt-3.5">{project.category}</Label>
        <h1 className="text-[clamp(28px,5vw,40px)]">{project.title}</h1>
        <p className="mb-7 text-[17px]/[1.7]">{project.summary}</p>
        <Button appearance="primary" as="a" href={project.demoUrl}>
          Live demo
        </Button>{" "}
        <Button as="a" href={project.repoUrl}>
          GitHub
        </Button>
        <dl className="my-7 flex flex-wrap gap-x-10 gap-y-4">
          <div>
            <Label as="dt" tight>
              My role
            </Label>
            <dd>{project.role}</dd>
          </div>
          <div>
            <Label as="dt" tight>
              Timeline
            </Label>
            <dd>{project.timeline}</dd>
          </div>
          <div>
            <Label as="dt" tight>
              Stack
            </Label>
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
