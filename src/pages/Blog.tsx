import { useMemo, useState } from "react";
import { Link, useLoaderData } from "react-router";
import PageMeta from "../components/common/PageMeta";
import { Button, Col, Input, Panel, Row, Tag, TagGroup } from "rsuite";
import ImagePlaceholder from "../components/ui/ImagePlaceholder";
import PostRow from "../components/ui/PostRow";
import type { loadPosts } from "../loaders";
import { pages } from "../site";

const Blog: React.FC = () => {
  const posts = useLoaderData<typeof loadPosts>();
  const featured = posts.find((p) => p.featured);
  const blogTags = [...new Set(posts.flatMap((p) => p.tags))];
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState<string | null>(null);

  const list = useMemo(
    () =>
      posts.filter(
        (p) =>
          !p.featured &&
          (!tag || p.tags.includes(tag)) &&
          p.title.toLowerCase().includes(query.trim().toLowerCase()),
      ),
    [posts, query, tag],
  );

  return (
    <>
      <PageMeta {...pages.blog} />
      <section className="wrap">
        <h1>Blog</h1>
        <p className="lead">Notes on what I am building and learning.</p>

        {featured && (
          <Panel bordered className="card mb">
            <Row gutter={24}>
              <Col xs={24} md={10}>
                <ImagePlaceholder height={220} label="Featured cover image" />
              </Col>
              <Col xs={24} md={14}>
                <small className="lbl">Featured · {featured.date}</small>
                <h2>{featured.title}</h2>
                <p>{featured.excerpt}</p>
                <Button appearance="primary" as={Link} to={`/blog/${featured.slug}`} className="mt">
                  Read post
                </Button>
              </Col>
            </Row>
          </Panel>
        )}

        <Row gutter={24}>
          <Col xs={24} md={16}>
            {list.length === 0 && <p>No posts match your filters.</p>}
            {list.map((p) => (
              <PostRow key={p.id} post={p} />
            ))}
            <p className="pager">Page 1 of 1</p>
          </Col>
          <Col xs={24} md={8}>
            <Panel bordered className="card mt">
              <small className="lbl">Search</small>
              <Input value={query} onChange={setQuery} placeholder="Search posts" aria-label="Search posts" />
              <small className="lbl mt">Tags</small>
              <TagGroup>
                {blogTags.map((t) => (
                  <Tag
                    key={t}
                    className={t === tag ? "tag-filter tag-on" : "tag-filter"}
                    as="button"
                    type="button"
                    aria-pressed={t === tag}
                    onClick={() => setTag(t === tag ? null : t)}
                  >
                    {t}
                  </Tag>
                ))}
              </TagGroup>
            </Panel>
          </Col>
        </Row>
      </section>
    </>
  );
};
export default Blog;
