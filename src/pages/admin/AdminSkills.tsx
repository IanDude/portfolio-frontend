import { useLoaderData } from "react-router";
import { Col, Panel, Row, Tag, TagGroup } from "rsuite";
import PageMeta from "../../components/common/PageMeta";
import type { loadSkills } from "../../loaders";

const AdminSkills: React.FC = () => {
  const skills = useLoaderData<typeof loadSkills>();
  return (
    <>
      <PageMeta title="Admin Skills | Ian Dudley Alojado" description="Manage skills" />
      <h1>Skills</h1>
      <Row gutter={16}>
        {skills.map((s) => (
          <Col key={s.group} xs={24} md={8}>
            <Panel bordered className="card" header={`${s.group} (${s.items.length})`}>
              <TagGroup>
                {s.items.map((item) => (
                  <Tag key={item}>{item}</Tag>
                ))}
              </TagGroup>
            </Panel>
          </Col>
        ))}
      </Row>
    </>
  );
};
export default AdminSkills;
