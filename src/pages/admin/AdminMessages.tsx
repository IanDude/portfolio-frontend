import { Tag } from "rsuite";
import PageMeta from "../../components/common/PageMeta";
import Card from "../../components/ui/Card";
import ListRow from "../../components/ui/ListRow";
import { useMessages } from "../../components/common/useMessages";

const AdminMessages: React.FC = () => {
  const messages = useMessages();
  return (
    <>
      <PageMeta title="Admin Messages | Ian Dudley Alojado" description="Messages from the contact form" />
      <h1>Messages</h1>
      <Card>
        {messages.length === 0 && <p>No messages yet.</p>}
        {messages.map((m) => (
          <ListRow key={m.id}>
            <div className="flex-1">
              {m.read ? <span>{m.sender}</span> : <b>{m.sender}</b>}
              <p className="mb-0">{m.preview}</p>
            </div>
            <Tag className={m.read ? undefined : "bg-btn text-btn-text"}>{m.read ? "Read" : "Unread"}</Tag>
          </ListRow>
        ))}
      </Card>
    </>
  );
};
export default AdminMessages;
