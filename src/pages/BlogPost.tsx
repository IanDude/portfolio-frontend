import { Link, useLoaderData } from "react-router";
import { Tag, TagGroup } from "rsuite";
import PageMeta from "../components/common/PageMeta";
import ArticleNav from "../components/ui/ArticleNav";
import ArticleSections from "../components/ui/ArticleSections";
import type { loadPost } from "../loaders";
import { postPage } from "../site";
import type { PostSummary } from "../types";
import NotFound from "./NotFound";

const target = (label: string, post?: PostSummary) => post && { to: `/blog/${post.slug}`, title: post.title, label };

const BlogPost: React.FC = () => {
  const { post, all } = useLoaderData<typeof loadPost>();
  if (!post) return <NotFound />;
  const index = all.findIndex((p) => p.slug === post.slug);

  return (
    <>
      <PageMeta {...postPage(post)} />
      <article className="wrap post">
        <Link to="/blog">← All posts</Link>
        <small className="lbl mt">{post.date}</small>
        <h1>{post.title}</h1>
        <p className="lead">{post.excerpt}</p>
        <TagGroup>
          {post.tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </TagGroup>
        <ArticleSections sections={post.sections} />
        {/* Posts are listed newest first. */}
        <ArticleNav
          label="More posts"
          previous={target("Newer", all[index - 1])}
          next={target("Older", all[index + 1])}
        />
      </article>
    </>
  );
};
export default BlogPost;
