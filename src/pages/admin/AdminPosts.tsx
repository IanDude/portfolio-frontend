import { useLoaderData } from "react-router";
import { Table } from "rsuite";
import PageMeta from "../../components/common/PageMeta";
import Card from "../../components/ui/Card";
import type { loadAllPosts } from "../../loaders";
import type { PostSummary } from "../../types";

const { Column, HeaderCell, Cell } = Table;

const AdminPosts: React.FC = () => {
  const posts = useLoaderData<typeof loadAllPosts>();
  return (
    <>
      <PageMeta title="Admin Posts | Ian Dudley Alojado" description="Manage blog posts" />
      <h1>Posts</h1>
      <Card>
        <Table autoHeight data={posts} wordWrap="break-word">
          <Column flexGrow={3} minWidth={220}>
            <HeaderCell>Title</HeaderCell>
            <Cell dataKey="title" />
          </Column>
          <Column flexGrow={1} minWidth={100}>
            <HeaderCell>Tags</HeaderCell>
            <Cell>{(row: PostSummary) => row.tags.join(", ")}</Cell>
          </Column>
          <Column flexGrow={1} minWidth={100}>
            <HeaderCell>Status</HeaderCell>
            <Cell dataKey="status" />
          </Column>
          <Column flexGrow={1} minWidth={120}>
            <HeaderCell>Date</HeaderCell>
            <Cell dataKey="date" />
          </Column>
        </Table>
      </Card>
    </>
  );
};
export default AdminPosts;
