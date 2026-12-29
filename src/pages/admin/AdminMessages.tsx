import { Panel, Tag } from "rsuite";
import PageMeta from "../../components/common/PageMeta";
import { useMessages } from "../../components/common/useMessages";

const AdminMessages: React.FC = () => {
  const messages = useMessages();
  return (
    <>
      <PageMeta title="Admin Messages | Ian Dudley Alojado" description="Messages from the contact form" />
      <h1>Messages</h1>
      <Panel bordered className="card">
        {messages.length === 0 && <p>No messages yet.</p>}
        {messages.map((m) => (
          <div className="li" key={m.id}>
            <div className="li-body">
              {m.read ? <span>{m.sender}</span> : <b>{m.sender}</b>}
              <p>{m.preview}</p>
            </div>
            <Tag className={m.read ? undefined : "tag-on"}>{m.read ? "Read" : "Unread"}</Tag>
          </div>
        ))}
      </Panel>
    </>
  );
};
export default AdminMessages;
