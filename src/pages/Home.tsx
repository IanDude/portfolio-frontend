import PageMeta from "../components/common/PageMeta";
import { Link, useLoaderData } from "react-router";
import { Button, Col, Panel, Row, Tag, TagGroup } from "rsuite";
import ImagePlaceholder from "../components/ui/ImagePlaceholder";
import PostRow from "../components/ui/PostRow";
import ProjectCard from "../components/ui/ProjectCard";
import { profile, yearsOfExperience } from "../content";
import type { loadHome } from "../loaders";
import { pages } from "../site";

const Home: React.FC = () => {
  const { projects, posts, skills } = useLoaderData<typeof loadHome>();
  const techStack = skills.flatMap((s) => s.items);
  const stats = [
    { label: "Years", value: yearsOfExperience },
    { label: "Projects", value: projects.length },
    { label: "Technologies", value: techStack.length },
  ];
  const featured = projects.filter((p) => p.featured);
  const [lead, ...others] = featured;

  return (
    <>
      <PageMeta {...pages.home} />
      <section className="wrap">
        <Row gutter={40}>
          <Col xs={24} md={13}>
            <small className="lbl">Backend-focused full-stack developer</small>
            <h1 className="hero">
              I build <em>reliable backends</em> and the interfaces on top.
            </h1>
            <p className="lead">{profile.lead}</p>
            <Button appearance="primary" size="lg" as={Link} to="/projects">
              View projects
            </Button>{" "}
            <Button size="lg" as="a" href="/resume.pdf">
              Download resume
            </Button>
            <Row gutter={16} className="mt">
              {stats.map((s) => (
                <Col key={s.label} xs={8}>
                  <Panel bordered className="card stat">
                    <h2>{s.value}</h2>
                    <small className="lbl">{s.label}</small>
                  </Panel>
                </Col>
              ))}
            </Row>
          </Col>
          <Col xs={24} md={11}>
            <Panel bordered className="card mt">
              <ImagePlaceholder height={400} label="Main image" />
            </Panel>
          </Col>
        </Row>
      </section>

      <section className="wrap">
        <small className="lbl">Featured work</small>
        <Row gutter={24}>
          <Col xs={24} md={16}>
            {lead && <ProjectCard project={lead} size="large" />}
          </Col>
          <Col xs={24} md={8}>
            {others.slice(0, 2).map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </Col>
        </Row>
        <Link to="/projects">All projects →</Link>
      </section>

      <section className="wrap">
        <small className="lbl">Tech stack</small>
        <TagGroup>
          {techStack.map((t) => (
            <Tag key={t} size="lg">
              {t}
            </Tag>
          ))}
        </TagGroup>
      </section>

      <section className="wrap">
        <small className="lbl">Latest from the blog</small>
        {posts
          .slice(0, 3)
          .map((p) => (
            <PostRow key={p.id} post={p} />
          ))}
      </section>

      <section className="wrap">
        <Panel bordered className="card cta-band">
          <div>
            <h2>Have a project in mind?</h2>
            <p>Tell me what you are building and I will reply within two working days.</p>
          </div>
          <Button appearance="primary" size="lg" as={Link} to="/contact">
            Contact me
          </Button>
        </Panel>
      </section>
    </>
  );
};
export default Home;
