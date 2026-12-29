import { useMemo, useState } from "react";
import { Link, useLoaderData } from "react-router";
import PageMeta from "../components/common/PageMeta";
import { Button, Col, Input, Row, TagGroup } from "rsuite";
import Card from "../components/ui/Card";
import FilterTag from "../components/ui/FilterTag";
import ImagePlaceholder from "../components/ui/ImagePlaceholder";
import Label from "../components/ui/Label";
import PostRow from "../components/ui/PostRow";
import Section from "../components/ui/Section";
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
      <Section>
        <h1>Blog</h1>
        <p className="mb-7 text-lg/normal">Notes on what I am building and learning.</p>

        {featured && (
          <Card className="mb-4">
            <Row gutter={24}>
              <Col xs={24} md={10}>
                <ImagePlaceholder height={220} label="Featured cover image" />
              </Col>
              <Col xs={24} md={14}>
                <Label>Featured · {featured.date}</Label>
                <h2>{featured.title}</h2>
                <p>{featured.excerpt}</p>
                <Button appearance="primary" as={Link} to={`/blog/${featured.slug}`} className="mt-3.5">
                  Read post
                </Button>
              </Col>
            </Row>
          </Card>
        )}

        <Row gutter={24}>
          <Col xs={24} md={16}>
            {list.length === 0 && <p>No posts match your filters.</p>}
            {list.map((p) => (
              <PostRow key={p.id} post={p} />
            ))}
            <p className="mt-7 text-center">Page 1 of 1</p>
          </Col>
          <Col xs={24} md={8}>
            <Card className="mt-3.5">
              <Label>Search</Label>
              <Input value={query} onChange={setQuery} placeholder="Search posts" aria-label="Search posts" />
              <Label className="mt-3.5">Tags</Label>
              <TagGroup>
                {blogTags.map((t) => (
                  <FilterTag key={t} active={t === tag} onClick={() => setTag(t === tag ? null : t)}>
                    {t}
                  </FilterTag>
                ))}
              </TagGroup>
            </Card>
          </Col>
        </Row>
      </Section>
    </>
  );
};
export default Blog;
