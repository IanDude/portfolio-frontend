import { useMemo, useState } from "react";
import PageMeta from "../components/common/PageMeta";
import { Link, useLoaderData } from "react-router";
import { Button, Col, Input, Row, Tag, TagGroup } from "rsuite";
import Card from "../components/ui/Card";
import FilterTag from "../components/ui/FilterTag";
import ImagePlaceholder from "../components/ui/ImagePlaceholder";
import Label from "../components/ui/Label";
import Section from "../components/ui/Section";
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
      <Section>
        <h1>Projects</h1>
        <p className="mb-7 text-lg/normal">APIs, full-stack apps and a few frontend experiments.</p>
        <Row gutter={24}>
          <Col xs={24} md={7}>
            <Card className="mb-4">
              <Label>Search</Label>
              <Input value={query} onChange={setQuery} placeholder="Search projects" aria-label="Search projects" />
              <Label className="mt-3.5">Category</Label>
              <TagGroup>
                {categories.map((c) => (
                  <FilterTag key={c} active={c === category} onClick={() => setCategory(c)}>
                    {c}
                  </FilterTag>
                ))}
              </TagGroup>
            </Card>
          </Col>
          <Col xs={24} md={17}>
            {visible.length === 0 && <Card>No projects match your filters.</Card>}
            {visible.map((p) => (
              <Card key={p.id} className="mb-4">
                <Row gutter={20}>
                  <Col xs={24} sm={8}>
                    <ImagePlaceholder height={130} label="Screenshot" />
                  </Col>
                  <Col xs={24} sm={16}>
                    <h4>
                      <Link to={`/projects/${p.slug}`}>{p.title}</Link>
                    </h4>
                    <p>{p.summary}</p>
                    <TagGroup className="mt-3.5">
                      {p.stack.map((s) => (
                        <Tag key={s}>{s}</Tag>
                      ))}
                    </TagGroup>
                    <Button
                      appearance="primary"
                      size="sm"
                      className="mt-3"
                      as={Link}
                      to={`/projects/${p.slug}`}
                      aria-label={`View details of ${p.title}`}
                    >
                      View details
                    </Button>{" "}
                    <Button size="sm" className="mt-3" as="a" href={p.demoUrl}>
                      Live demo
                    </Button>{" "}
                    <Button size="sm" className="mt-3" as="a" href={p.repoUrl}>
                      GitHub
                    </Button>
                  </Col>
                </Row>
              </Card>
            ))}
          </Col>
        </Row>
      </Section>
    </>
  );
};
export default Projects;
