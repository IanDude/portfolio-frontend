import type { ContentSection } from "../../types";

const ArticleSections = ({ sections }: { sections: ContentSection[] }) => {
  return sections.map((section) => (
    <section key={section.heading}>
      <h2 className="mt-10">{section.heading}</h2>
      {section.paragraphs.map((paragraph) => (
        <p key={paragraph} className="text-[17px]/[1.7]">
          {paragraph}
        </p>
      ))}
      {section.code && (
        <pre className="my-5 overflow-x-auto rounded-md border-2 border-line bg-card px-5 py-4 font-mono text-[13px]/[1.7] text-head">
          <code>{section.code}</code>
        </pre>
      )}
    </section>
  ));
};
export default ArticleSections;
