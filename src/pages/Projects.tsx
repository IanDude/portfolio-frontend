import { useMemo, useState } from "react";
import PageMeta from "../components/common/PageMeta";
import { Link, useLoaderData } from "react-router";
import { Button, Col, Input, Panel, Row, Tag, TagGroup } from "rsuite";
import ImagePlaceholder from "../components/ui/ImagePlaceholder";
import { categories } from "../content";
import type { loadProjects } from "../loaders";
import { pages } from "../site";
import type { Category } from "../types";

const Projects: React.FC = () => {
  const projects = useLoaderData<typeof loadProjects>();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"All" | Category>("All");

  const visible = useMemo(
    () =>
      projects.filter(
        (p) =>
          (category === "All" || p.category === category) &&
          p.title.toLowerCase().includes(query.trim().toLowerCase()),
      ),
    [projects, query, category],
  );

  return (
    <>
      <PageMeta {...pages.projects} />
      <section className="wrap">
        <h1>Projects</h1>
        <p className="lead">APIs, full-stack apps and a few frontend experiments.</p>
        <Row gutter={24}>
          <Col xs={24} md={7}>
            <Panel bordered className="card mb">
              <small className="lbl">Search</small>
              <Input value={query} onChange={setQuery} placeholder="Search projects" aria-label="Search projects" />
              <small className="lbl mt">Category</small>
              <TagGroup>
                {categories.map((c) => (
                  <Tag
                    key={c}
                    className={c === category ? "tag-filter tag-on" : "tag-filter"}
                    as="button"
                    type="button"
                    aria-pressed={c === category}
                    onClick={() => setCategory(c)}
                  >
                    {c}
                  </Tag>
                ))}
              </TagGroup>
            </Panel>
          </Col>
          <Col xs={24} md={17}>
            {visible.length === 0 && <Panel bordered className="card">No projects match your filters.</Panel>}
            {visible.map((p) => (
              <Panel key={p.id} bordered className="card mb">
                <Row gutter={20}>
                  <Col xs={24} sm={8}>
                    <ImagePlaceholder height={130} label="Screenshot" />
                  </Col>
                  <Col xs={24} sm={16}>
                    <h4>
                      <Link to={`/projects/${p.slug}`}>{p.title}</Link>
                    </h4>
                    <p>{p.summary}</p>
                    <TagGroup className="mt">
                      {p.stack.map((s) => (
                        <Tag key={s}>{s}</Tag>
                      ))}
                    </TagGroup>
                    <Button appearance="primary" size="sm" as={Link} to={`/projects/${p.slug}`} aria-label={`View details of ${p.title}`}>
                      View details
                    </Button>{" "}
                    <Button size="sm" as="a" href={p.demoUrl}>
                      Live demo
                    </Button>{" "}
                    <Button size="sm" as="a" href={p.repoUrl}>
                      GitHub
                    </Button>
                  </Col>
                </Row>
              </Panel>
            ))}
          </Col>
        </Row>
      </section>
    </>
  );
};
export default Projects;
