import { useState } from "react";
import App from "../App";
import PageMeta from "../components/common/PageMeta";
import { Link, Navigate, useLocation } from "react-router";
import { Button, Form, Message, Panel, Schema } from "rsuite";
import LoadingBar from "../components/ui/LoadingBar";
import Logo from "../components/ui/Logo";
import { ApiError } from "../api/ApiError";
import { useAuth } from "../context/AuthContext";
import NotFound from "./NotFound";

const { StringType } = Schema.Types;

const model = Schema.Model({
  email: StringType().isRequired("Email is required.").isEmail("Enter a valid email."),
  password: StringType().isRequired("Password is required."),
});

const Login: React.FC = () => {
  const { user, login } = useAuth();
  const { state } = useLocation();
  const [value, setValue] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async () => {
    if (loading) return;
    setLoading(true);
    setError("");
    try {
      await login(value);
    } catch (reason) {
      const refused = reason instanceof ApiError && reason.status === 401;
      setError(refused ? "Wrong email or password." : "Could not sign in. Please try again.");
      setLoading(false);
    }
  };

  // Opened by typing the address instead of through the footer: act as if the page does not exist.
  if (!state?.unlocked) {
    return (
      <App>
        <NotFound />
      </App>
    );
  }

  if (user) {
    return (
      <>
        <LoadingBar />
        <Navigate to="/admin" replace />
      </>
    );
  }

  return (
    <>
      <PageMeta title="Login | Ian Dudley Alojado" description="Login Page" />
      <div className="split">
        <div className="side">
          <Logo />
          <div>
            <h1 className="hero">
              Manage your <em>portfolio</em>.
            </h1>
            <p>Projects, posts, career entries, and messages in one place.</p>
          </div>
          <Link to="/">← Back to site</Link>
        </div>
        <div className="formside">
          <Panel bordered className="card" style={{ width: "100%", maxWidth: 400 }}>
            <h2 className="mb">Owner login</h2>
            <Form fluid model={model} formValue={value} onChange={(v) => setValue(v as typeof value)} onSubmit={submit}>
              <Form.Group controlId="email">
                <Form.Label>Email</Form.Label>
                <Form.Control name="email" type="email" />
              </Form.Group>
              <Form.Group controlId="password">
                <Form.Label>Password</Form.Label>
                <Form.Control name="password" type="password" autoComplete="current-password" />
              </Form.Group>
              <Button appearance="primary" block type="submit" loading={loading}>
                Sign in
              </Button>
              {error && (
                <Message type="error" showIcon className="mt" role="alert">
                  {error}
                </Message>
              )}
              <p className="mt small">Single owner account. No sign-up page.</p>
            </Form>
          </Panel>
        </div>
      </div>
    </>
  );
};
export default Login;
