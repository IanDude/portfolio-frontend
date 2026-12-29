import PageMeta from "../components/common/PageMeta";
import { useLoaderData } from "react-router";
import { Button, Col, Panel, Row, Tag, TagGroup, Timeline } from "rsuite";
import ImagePlaceholder from "../components/ui/ImagePlaceholder";
import SocialLinks from "../components/ui/SocialLinks";
import { education, profile } from "../content";
import type { loadAbout } from "../loaders";
import { pages } from "../site";

const About: React.FC = () => {
  const { career, skills } = useLoaderData<typeof loadAbout>();
  return (
    <>
      <PageMeta {...pages.about} />
      <section className="wrap">
        <Row gutter={32}>
          <Col xs={24} md={8}>
            <Panel bordered className="card mb" style={{ textAlign: "center" }}>
              <ImagePlaceholder height={240} label="Portrait photo" />
              <h2 className="mt">Ian Dudley Alojado</h2>
              <p>Backend-focused full-stack developer</p>
              <Button appearance="primary" block as="a" href="/resume.pdf" className="mt">
                Download resume
              </Button>
              <p className="mt small">
                <SocialLinks />
              </p>
            </Panel>
          </Col>
          <Col xs={24} md={16}>
            <h1>About me</h1>
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            <small className="lbl mt">Skills</small>
            <Row gutter={16}>
              {skills.map((s) => (
                <Col key={s.group} xs={24} sm={8}>
                  <Panel bordered className="card mb">
                    <small className="lbl">{s.group}</small>
                    <TagGroup>
                      {s.items.map((item, i) => (
                        <Tag key={`${s.group}-${i}`}>{item}</Tag>
                      ))}
                    </TagGroup>
                  </Panel>
                </Col>
              ))}
            </Row>

            <small className="lbl mt">Experience</small>
            <Timeline>
              {career.map((c) => (
                <Timeline.Item key={c.id}>
                  <b>{c.role}</b> · {c.company}
                  <div>{c.period}</div>
                  <p>{c.summary}</p>
                </Timeline.Item>
              ))}
            </Timeline>

            <small className="lbl">Education</small>
            <Panel bordered className="card">
              <h4>{education.degree}</h4>
              <p>{education.school}</p>
            </Panel>
          </Col>
        </Row>
      </section>
    </>
  );
};
export default About;
