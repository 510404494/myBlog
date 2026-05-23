import { Link } from 'react-router-dom';
import TagBadge from '../TagBadge/TagBadge';
import './ArticleCard.css';

export default function ArticleCard({ post }) {
  return (
    <article className="article-card">
      <Link to={`/post/${post.slug}`} className="article-card-link">
        <h2 className="article-card-title">{post.title}</h2>
      </Link>
      <time className="article-card-date" dateTime={post.date}>
        {post.date}
      </time>
      <p className="article-card-summary">{post.summary}</p>
      <div className="article-card-tags">
        {post.tags.map((tag) => (
          <TagBadge key={tag} tag={tag} />
        ))}
      </div>
    </article>
  );
}
