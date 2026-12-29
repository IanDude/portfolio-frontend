import { useState } from "react";
import PageMeta from "../components/common/PageMeta";
import { Button, Col, Form, Message, Row, Schema, Textarea } from "rsuite";
import Card from "../components/ui/Card";
import HeroTitle from "../components/ui/HeroTitle";
import Label from "../components/ui/Label";
import Section from "../components/ui/Section";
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
      <Section>
        <Row gutter={40}>
          <Col xs={24} md={12}>
            <Label>Contact</Label>
            <HeroTitle>
              Let us build something <em>together</em>.
            </HeroTitle>
            <p className="mb-7 text-lg/normal">I reply within two working days. Tell me what you are building, your timeline and how I can help.</p>
            {contactMethods.map((m) => (
              <Card key={m.label} className="mb-4">
                <Label>{m.label}</Label>
                <a href={m.href}>{m.value}</a>
              </Card>
            ))}
            <Button as="a" href="/resume.pdf">
              Download resume
            </Button>
          </Col>
          <Col xs={24} md={12}>
            <Card>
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
                  className="absolute -left-[9999px]"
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
                  <Message type="success" showIcon className="mt-3.5" role="status">
                    Thank you! Your message was sent.
                  </Message>
                )}
                {status === "failed" && (
                  <Message type="error" showIcon className="mt-3.5" role="alert">
                    Your message could not be sent. Please try again, or email me instead.
                  </Message>
                )}
              </Form>
            </Card>
          </Col>
        </Row>
      </Section>
    </>
  );
};
export default Contact;
