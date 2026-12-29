import PageMeta from "../components/common/PageMeta";
import { useLoaderData } from "react-router";
import { Button, Col, Row, Tag, TagGroup, Timeline } from "rsuite";
import Card from "../components/ui/Card";
import ImagePlaceholder from "../components/ui/ImagePlaceholder";
import Label from "../components/ui/Label";
import Section from "../components/ui/Section";
import SocialLinks from "../components/ui/SocialLinks";
import { education, profile } from "../content";
import type { loadAbout } from "../loaders";
import { pages } from "../site";

const About: React.FC = () => {
  const { career, skills } = useLoaderData<typeof loadAbout>();
  return (
    <>
      <PageMeta {...pages.about} />
      <Section>
        <Row gutter={32}>
          <Col xs={24} md={8}>
            <Card className="mb-4 text-center">
              <ImagePlaceholder height={240} label="Portrait photo" />
              <h2 className="mt-3.5">Ian Dudley Alojado</h2>
              <p>Backend-focused full-stack developer</p>
              <Button appearance="primary" block as="a" href="/resume.pdf" className="mt-3.5">
                Download resume
              </Button>
              <p className="mt-3.5 text-sm/normal">
                <SocialLinks />
              </p>
            </Card>
          </Col>
          <Col xs={24} md={16}>
            <h1>About me</h1>
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            <Label className="mt-3.5">Skills</Label>
            <Row gutter={16}>
              {skills.map((s) => (
                <Col key={s.group} xs={24} sm={8}>
                  <Card className="mb-4">
                    <Label>{s.group}</Label>
                    <TagGroup>
                      {s.items.map((item, i) => (
                        <Tag key={`${s.group}-${i}`}>{item}</Tag>
                      ))}
                    </TagGroup>
                  </Card>
                </Col>
              ))}
            </Row>

            <Label className="mt-3.5">Experience</Label>
            <Timeline>
              {career.map((c) => (
                <Timeline.Item key={c.id}>
                  <b>{c.role}</b> · {c.company}
                  <div>{c.period}</div>
                  <p>{c.summary}</p>
                </Timeline.Item>
              ))}
            </Timeline>

            <Label>Education</Label>
            <Card>
              <h4>{education.degree}</h4>
              <p>{education.school}</p>
            </Card>
          </Col>
        </Row>
      </Section>
    </>
  );
};
export default About;
