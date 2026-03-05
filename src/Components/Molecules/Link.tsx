import { Link as RouterLink } from "react-router";

const Link = ({ to, children }: { to: string; children: React.ReactNode }) => {
  return <RouterLink to={to}>{children}</RouterLink>;
};

export default Link;
