import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p>&copy; {new Date().getFullYear()} 我的博客 &mdash; Built with React + Vite</p>
      </div>
    </footer>
  );
}
