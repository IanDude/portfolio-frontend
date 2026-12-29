import type { ContentSection } from "../../types";

const ArticleSections = ({ sections }: { sections: ContentSection[] }) => {
  return sections.map((section) => (
    <section key={section.heading}>
      <h2>{section.heading}</h2>
      {section.paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {section.code && (
        <pre className="code post-code">
          <code>{section.code}</code>
        </pre>
      )}
    </section>
  ));
};
export default ArticleSections;
