import { Outlet } from "react-router";
import App from "../../App";
import { useAuth } from "../../context/AuthContext";
import NotFound from "../../pages/NotFound";

// Wraps the admin routes. Signed-out visitors see the 404 page, not the login page, because the
// login page is only meant to be found through the footer (see Footer.tsx).
const RequireAuth: React.FC = () => {
  const { user } = useAuth();
  if (user) return <Outlet />;
  return (
    <App>
      <NotFound />
    </App>
  );
};
export default RequireAuth;
