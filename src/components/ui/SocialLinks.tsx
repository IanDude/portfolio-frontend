import { contactMethods } from "../../content";

const SocialLinks: React.FC = () => {
  return (
    <span className="inline-flex gap-3">
      {contactMethods.map((method) => (
        <a key={method.label} href={method.href}>
          {method.label}
        </a>
      ))}
    </span>
  );
};
export default SocialLinks;
