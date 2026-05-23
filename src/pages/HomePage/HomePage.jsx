import { useState, useEffect } from 'react';
import { supabase, isSupabaseAvailable } from '../../lib/supabase';
import fallbackPosts from '../../data/posts';
import ArticleCard from '../../components/ArticleCard/ArticleCard';
import './HomePage.css';

function SkeletonCard() {
  return (
    <div className="article-card skeleton-card">
      <div className="skeleton skeleton-title" />
      <div className="skeleton skeleton-date" />
      <div className="skeleton skeleton-text" />
      <div className="skeleton skeleton-text short" />
      <div className="skeleton-tags">
        <div className="skeleton skeleton-tag" />
        <div className="skeleton skeleton-tag" />
      </div>
    </div>
  );
}

export default function HomePage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!isSupabaseAvailable()) {
      setPosts(fallbackPosts);
      setLoading(false);
      return;
    }

    supabase
      .from('posts')
      .select('*')
      .order('date', { ascending: false })
      .then(({ data, error: err }) => {
        if (err) throw err;
        setPosts(data);
      })
      .catch((err) => {
        console.warn('Supabase 查询失败，使用本地数据:', err.message);
        setPosts(fallbackPosts);
        setError(err.message);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="home-page">
        <h1 className="home-page-title">所有文章</h1>
        <div className="home-page-grid">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
      </div>
    );
  }

  return (
    <div className="home-page">
      <h1 className="home-page-title">所有文章</h1>
      {error && (
        <div className="home-page-notice">
          数据库连接失败，当前显示本地缓存数据。
          <button onClick={() => window.location.reload()} className="retry-btn">
            重试
          </button>
        </div>
      )}
      {posts.length === 0 ? (
        <p className="home-page-empty">还没有文章。</p>
      ) : (
        <div className="home-page-grid">
          {posts.map((post) => (
            <ArticleCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
