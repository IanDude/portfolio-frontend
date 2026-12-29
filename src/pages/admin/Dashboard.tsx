import { Link, useLoaderData } from "react-router";
import { Button, Col, Row, Table } from "rsuite";
import PageMeta from "../../components/common/PageMeta";
import Card from "../../components/ui/Card";
import Label from "../../components/ui/Label";
import ListRow from "../../components/ui/ListRow";
import { useMessages } from "../../components/common/useMessages";
import type { loadDashboard } from "../../loaders";

const { Column, HeaderCell, Cell } = Table;

// TODO: enable these buttons once there are forms and API calls for saving changes.
const offline = "Not available yet";

const rowAction = "mr-2.5 h-auto p-0 align-baseline text-[14px]";

const Dashboard: React.FC = () => {
  const { projects, posts, career } = useLoaderData<typeof loadDashboard>();
  const messages = useMessages();
  const unread = messages.filter((m) => !m.read);
  const drafts = posts.filter((p) => p.status === "Draft");
  const stats = [
    { label: "Projects", value: projects.length },
    { label: "Posts", value: posts.length },
    { label: "Unread messages", value: unread.length },
    { label: "Career entries", value: career.length },
  ];

  return (
    <>
      <PageMeta title="Admin | Ian Dudley Alojado" description="Admin Page" />
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1>Dashboard</h1>
        <div>
          <Button appearance="primary" disabled title={offline}>
            + New project
          </Button>{" "}
          <Button disabled title={offline}>
            + New post
          </Button>
        </div>
      </div>

      <Row gutter={16}>
        {stats.map((s) => (
          <Col key={s.label} xs={12} md={6}>
            <Card className="mb-4">
              <Label>{s.label}</Label>
              <h2>{s.value}</h2>
            </Card>
          </Col>
        ))}
      </Row>

      <Row gutter={24}>
        <Col xs={24} md={15}>
          <Card className="mb-4" header="Projects">
            <Table autoHeight data={projects.slice(0, 4)} rowHeight={52}>
              <Column flexGrow={2} minWidth={160}>
                <HeaderCell>Title</HeaderCell>
                <Cell dataKey="title" />
              </Column>
              <Column flexGrow={1} minWidth={100}>
                <HeaderCell>Status</HeaderCell>
                <Cell dataKey="status" />
              </Column>
              <Column flexGrow={1} minWidth={90}>
                <HeaderCell>Updated</HeaderCell>
                <Cell dataKey="updated" />
              </Column>
              <Column flexGrow={1} minWidth={115}>
                <HeaderCell>Actions</HeaderCell>
                <Cell>
                  {() => (
                    <>
                      <Button size="xs" appearance="link" className={rowAction} disabled title={offline}>
                        Edit
                      </Button>
                      <Button size="xs" appearance="link" className={rowAction} disabled title={offline}>
                        Delete
                      </Button>
                    </>
                  )}
                </Cell>
              </Column>
            </Table>
          </Card>
        </Col>
        <Col xs={24} md={9}>
          <Card className="mb-4" header="Unread messages">
            {unread.map((m) => (
              <ListRow key={m.id}>
                <span>
                  <b>{m.sender}</b> · {m.preview}
                </span>
                <Link to="/admin/messages">Open</Link>
              </ListRow>
            ))}
          </Card>
          <Card className="mb-4" header="Drafts">
            {drafts.map((p) => (
              <ListRow key={p.id}>
                <span>{p.title}</span>
                <Link to="/admin/posts">View</Link>
              </ListRow>
            ))}
          </Card>
        </Col>
      </Row>
    </>
  );
};
export default Dashboard;
