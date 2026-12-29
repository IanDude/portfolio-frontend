import { useLoaderData } from "react-router";
import { Table } from "rsuite";
import PageMeta from "../../components/common/PageMeta";
import Card from "../../components/ui/Card";
import type { loadCareer } from "../../loaders";

const { Column, HeaderCell, Cell } = Table;

const AdminCareer: React.FC = () => {
  const career = useLoaderData<typeof loadCareer>();
  return (
    <>
      <PageMeta title="Admin Career | Ian Dudley Alojado" description="Manage career entries" />
      <h1>Career</h1>
      <Card>
        <Table autoHeight data={career} wordWrap="break-word">
          <Column flexGrow={1} minWidth={160}>
            <HeaderCell>Role</HeaderCell>
            <Cell dataKey="role" />
          </Column>
          <Column flexGrow={1} minWidth={170}>
            <HeaderCell>Company</HeaderCell>
            <Cell dataKey="company" />
          </Column>
          <Column flexGrow={1} minWidth={130}>
            <HeaderCell>Period</HeaderCell>
            <Cell dataKey="period" />
          </Column>
          <Column flexGrow={3} minWidth={280}>
            <HeaderCell>Summary</HeaderCell>
            <Cell dataKey="summary" />
          </Column>
        </Table>
      </Card>
    </>
  );
};
export default AdminCareer;
