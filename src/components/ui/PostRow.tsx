import { Link } from "react-router";
import type { PostSummary } from "../../types";

const PostRow = ({ post }: { post: PostSummary }) => {
  return (
    <div className="li">
      <span className="li-date">{post.date}</span>
      <div className="li-body">
        <h4>
          <Link to={`/blog/${post.slug}`}>{post.title}</Link>
        </h4>
        <p>{post.excerpt}</p>
      </div>
      <Link to={`/blog/${post.slug}`} aria-label={`Read ${post.title}`}>
        Read →
      </Link>
    </div>
  );
};
export default PostRow;
