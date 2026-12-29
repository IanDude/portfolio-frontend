import { Link } from "react-router";
import ListRow from "./ListRow";
import type { PostSummary } from "../../types";

const PostRow = ({ post }: { post: PostSummary }) => {
  return (
    <ListRow className="phone:flex-wrap phone:gap-y-1">
      <span className="w-[110px] flex-none phone:w-full phone:text-sm/normal">{post.date}</span>
      <div className="flex-1">
        <h4>
          <Link to={`/blog/${post.slug}`}>{post.title}</Link>
        </h4>
        <p className="mb-0">{post.excerpt}</p>
      </div>
      <Link to={`/blog/${post.slug}`} aria-label={`Read ${post.title}`}>
        Read →
      </Link>
    </ListRow>
  );
};
export default PostRow;
