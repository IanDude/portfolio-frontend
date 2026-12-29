import { useState } from "react";
import PageMeta from "../components/common/PageMeta";
import { Button, Col, Form, Message, Panel, Row, Schema, Textarea } from "rsuite";
import { sendMessage } from "../api";
import { contactMethods } from "../content";
import { pages } from "../site";
import type { ContactForm } from "../types";

const { StringType } = Schema.Types;

const model = Schema.Model({
  name: StringType().isRequired("Name is required."),
  email: StringType().isRequired("Email is required.").isEmail("Enter a valid email."),
  message: StringType().isRequired("Message is required.").minLength(10, "At least 10 characters."),
});

type Status = "idle" | "sending" | "sent" | "failed";

const empty: ContactForm = { name: "", email: "", message: "", website: "" };

const Contact: React.FC = () => {
  const [value, setValue] = useState(empty);
  const [status, setStatus] = useState<Status>("idle");

  const submit = async () => {
    if (status === "sending") return;
    setStatus("sending");
    try {
      await sendMessage(value);
      setStatus("sent");
      setValue(empty);
    } catch {
      // Keeps the text in the form, so nothing has to be typed again.
      setStatus("failed");
    }
  };

  return (
    <>
      <PageMeta {...pages.contact} />
      <section className="wrap">
        <Row gutter={40}>
          <Col xs={24} md={12}>
            <small className="lbl">Contact</small>
            <h1 className="hero">
              Let us build something <em>together</em>.
            </h1>
            <p className="lead">I reply within two working days. Tell me what you are building, your timeline and how I can help.</p>
            {contactMethods.map((m) => (
              <Panel key={m.label} bordered className="card mb">
                <small className="lbl">{m.label}</small>
                <a href={m.href}>{m.value}</a>
              </Panel>
            ))}
            <Button as="a" href="/resume.pdf">
              Download resume
            </Button>
          </Col>
          <Col xs={24} md={12}>
            <Panel bordered className="card">
              <Form fluid model={model} formValue={value} onChange={(v) => setValue((current) => ({ ...current, ...v }))} onSubmit={submit}>
                <Form.Group controlId="name">
                  <Form.Label>Name</Form.Label>
                  <Form.Control name="name" />
                </Form.Group>
                <Form.Group controlId="email">
                  <Form.Label>Email</Form.Label>
                  <Form.Control name="email" type="email" />
                </Form.Group>
                <Form.Group controlId="message">
                  <Form.Label>Message</Form.Label>
                  <Form.Control name="message" rows={6} accepter={Textarea} />
                </Form.Group>
                <input
                  className="honeypot"
                  name="website"
                  value={value.website}
                  onChange={(event) => setValue((current) => ({ ...current, website: event.target.value }))}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />
                <Button appearance="primary" type="submit" loading={status === "sending"}>
                  Send message
                </Button>
                {status === "sent" && (
                  <Message type="success" showIcon className="mt" role="status">
                    Thank you! Your message was sent.
                  </Message>
                )}
                {status === "failed" && (
                  <Message type="error" showIcon className="mt" role="alert">
                    Your message could not be sent. Please try again, or email me instead.
                  </Message>
                )}
              </Form>
            </Panel>
          </Col>
        </Row>
      </section>
    </>
  );
};
export default Contact;
