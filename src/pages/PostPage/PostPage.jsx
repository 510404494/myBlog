import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase, isSupabaseAvailable } from '../../lib/supabase';
import { getPostBySlug } from '../../data/posts';
import TagBadge from '../../components/TagBadge/TagBadge';
import './PostPage.css';

function SkeletonPost() {
  return (
    <div className="post-page">
      <div className="skeleton skeleton-back" />
      <div className="skeleton skeleton-post-title" />
      <div className="skeleton skeleton-post-meta" />
      <div className="skeleton skeleton-post-line" />
      <div className="skeleton skeleton-post-line" />
      <div className="skeleton skeleton-post-line" />
      <div className="skeleton skeleton-post-line short" />
    </div>
  );
}

export default function PostPage() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!isSupabaseAvailable()) {
      setPost(getPostBySlug(slug));
      setLoading(false);
      return;
    }

    supabase
      .from('posts')
      .select('*')
      .eq('slug', slug)
      .single()
      .then(({ data, error: err }) => {
        if (err) throw err;
        setPost(data);
      })
      .catch((err) => {
        console.warn('Supabase 查询失败，使用本地数据:', err.message);
        setPost(getPostBySlug(slug));
        setError(err.message);
      })
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return <SkeletonPost />;
  }

  if (!post) {
    return (
      <div className="post-not-found">
        <h2>文章未找到</h2>
        <p>抱歉，没有找到这篇文章。</p>
        <Link to="/">&larr; 返回首页</Link>
      </div>
    );
  }

  return (
    <article className="post-page">
      <Link to="/" className="post-back-link">&larr; 返回首页</Link>
      {error && (
        <div className="home-page-notice">
          数据库连接失败，当前显示本地缓存数据。
        </div>
      )}
      <header className="post-header">
        <h1 className="post-title">{post.title}</h1>
        <div className="post-meta">
          <time dateTime={post.date}>{post.date}</time>
          <span className="post-meta-sep">&middot;</span>
          <div className="post-tags">
            {post.tags.map((tag) => (
              <TagBadge key={tag} tag={tag} />
            ))}
          </div>
        </div>
      </header>
      <div
        className="post-content"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
    </article>
  );
}
