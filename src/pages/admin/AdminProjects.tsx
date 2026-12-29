import { useLoaderData } from "react-router";
import { Table } from "rsuite";
import PageMeta from "../../components/common/PageMeta";
import Card from "../../components/ui/Card";
import type { loadAllProjects } from "../../loaders";
import type { ProjectSummary } from "../../types";

const { Column, HeaderCell, Cell } = Table;

const AdminProjects: React.FC = () => {
  const projects = useLoaderData<typeof loadAllProjects>();
  return (
    <>
      <PageMeta title="Admin Projects | Ian Dudley Alojado" description="Manage projects" />
      <h1>Projects</h1>
      <Card>
        <Table autoHeight data={projects} wordWrap="break-word">
          <Column flexGrow={2} minWidth={150}>
            <HeaderCell>Title</HeaderCell>
            <Cell dataKey="title" />
          </Column>
          <Column flexGrow={1} minWidth={100}>
            <HeaderCell>Category</HeaderCell>
            <Cell dataKey="category" />
          </Column>
          <Column flexGrow={2} minWidth={210}>
            <HeaderCell>Stack</HeaderCell>
            <Cell>{(row: ProjectSummary) => row.stack.join(", ")}</Cell>
          </Column>
          <Column flexGrow={1} minWidth={100}>
            <HeaderCell>Status</HeaderCell>
            <Cell dataKey="status" />
          </Column>
          <Column flexGrow={1} minWidth={120}>
            <HeaderCell>Updated</HeaderCell>
            <Cell dataKey="updated" />
          </Column>
        </Table>
      </Card>
    </>
  );
};
export default AdminProjects;
