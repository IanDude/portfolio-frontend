import PageMeta from "../components/common/PageMeta";
import { Link, useLoaderData } from "react-router";
import { Button, Col, Row, Tag, TagGroup } from "rsuite";
import Card from "../components/ui/Card";
import HeroTitle from "../components/ui/HeroTitle";
import ImagePlaceholder from "../components/ui/ImagePlaceholder";
import Label from "../components/ui/Label";
import PostRow from "../components/ui/PostRow";
import ProjectCard from "../components/ui/ProjectCard";
import Section from "../components/ui/Section";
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
      <Section>
        <Row gutter={40}>
          <Col xs={24} md={13}>
            <Label>Backend-focused full-stack developer</Label>
            <HeroTitle>
              I build <em>reliable backends</em> and the interfaces on top.
            </HeroTitle>
            <p className="mb-7 text-lg/normal">{profile.lead}</p>
            <Button appearance="primary" size="lg" as={Link} to="/projects">
              View projects
            </Button>{" "}
            <Button size="lg" as="a" href="/resume.pdf">
              Download resume
            </Button>
            <Row gutter={16} className="mt-3.5">
              {stats.map((s) => (
                <Col key={s.label} xs={8}>
                  <Card bodyProps={{ className: "phone:px-2 phone:py-3" }}>
                    <h2>{s.value}</h2>
                    <Label className="phone:mb-0 phone:text-[10px] phone:tracking-normal">{s.label}</Label>
                  </Card>
                </Col>
              ))}
            </Row>
          </Col>
          <Col xs={24} md={11}>
            <Card className="mt-3.5">
              <ImagePlaceholder height={400} label="Main image" />
            </Card>
          </Col>
        </Row>
      </Section>

      <Section>
        <Label>Featured work</Label>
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
      </Section>

      <Section>
        <Label>Tech stack</Label>
        <TagGroup>
          {techStack.map((t) => (
            <Tag key={t} size="lg">
              {t}
            </Tag>
          ))}
        </TagGroup>
      </Section>

      <Section>
        <Label>Latest from the blog</Label>
        {posts
          .slice(0, 3)
          .map((p) => (
            <PostRow key={p.id} post={p} />
          ))}
      </Section>

      <Section>
        <Card>
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <h2>Have a project in mind?</h2>
              <p>Tell me what you are building and I will reply within two working days.</p>
            </div>
            <Button appearance="primary" size="lg" as={Link} to="/contact">
              Contact me
            </Button>
          </div>
        </Card>
      </Section>
    </>
  );
};
export default Home;
