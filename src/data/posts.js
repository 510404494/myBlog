const posts = [
  {
    slug: 'build-blog-with-vite-react',
    title: '使用 Vite 和 React 搭建个人博客',
    date: '2026-05-20',
    summary: '从零开始，使用 Vite 构建工具和 React 框架搭建一个简洁、高性能的个人博客网站。',
    tags: ['React', 'Vite', '教程'],
    content: `
<h2>为什么选择 Vite + React？</h2>
<p>Vite 是一个由 Vue.js 作者尤雨溪开发的现代化前端构建工具。它利用浏览器原生 ES Module 支持，提供了极快的冷启动和热更新体验。配合 React 18，我们可以快速搭建一个高性能的博客应用。</p>

<h2>项目初始化</h2>
<p>使用 Vite 的脚手架命令可以一键创建 React 项目：</p>
<pre><code>npm create vite@latest my-blog -- --template react</code></pre>
<p>这个命令会生成一个包含 Vite、React 18 和基础配置的项目结构。默认配置已经足够我们开始开发了。</p>

<h2>技术选型</h2>
<p>在这个博客项目中，我们选择了以下技术栈：</p>
<ul>
  <li><strong>react-router-dom</strong> — 实现前端路由，支持首页和文章详情页</li>
  <li><strong>原生 CSS</strong> — 使用 CSS 变量实现主题系统，无需额外的 CSS 框架</li>
  <li><strong>静态数据</strong> — 文章内容以 JS 模块形式存储，无需后端服务</li>
</ul>

<h2>核心功能</h2>
<p>一个基本的个人博客需要以下几个核心功能：</p>
<ol>
  <li>文章列表页 — 展示所有文章的卡片视图</li>
  <li>文章详情页 — 展示单篇文章的完整内容</li>
  <li>标签系统 — 为文章分类打标签</li>
  <li>响应式设计 — 适配桌面和移动设备</li>
  <li>暗色模式 — 根据系统主题自动切换</li>
</ol>

<h2>总结</h2>
<p>使用 Vite + React 搭建个人博客是一个非常好的学习项目。你可以在实现基本功能后，逐步添加评论系统、搜索功能、RSS 订阅等高级特性。关键是先让博客跑起来，然后不断迭代改进。</p>
    `.trim(),
  },
  {
    slug: 'react-18-new-features',
    title: 'React 18 新特性详解',
    date: '2026-05-15',
    summary: 'React 18 带来了并发渲染、自动批处理、Suspense 改进等重要特性，本文逐一解析。',
    tags: ['React', 'JavaScript', '前端'],
    content: `
<h2>并发渲染（Concurrent Rendering）</h2>
<p>React 18 最大的变化是引入了并发特性。这不是一个具体的功能，而是一种新的底层机制，使 React 可以同时准备多个 UI 版本。</p>
<p>在 React 18 之前，渲染是一个单一的、不间断的同步过程。一旦开始渲染，就不能中断。这意味着在渲染大型列表时，用户的输入可能会感到卡顿。</p>

<h2>自动批处理（Automatic Batching）</h2>
<p>在之前的版本中，React 只在事件处理函数内部进行批处理。在 Promise、setTimeout 或原生事件中，多个状态更新不会被批处理：</p>
<pre><code>// React 17: 两次独立渲染
fetch('/api').then(() => {
  setCount(c => c + 1);
  setFlag(f => !f);
  // 触发两次渲染
});

// React 18: 自动合并为一次渲染
fetch('/api').then(() => {
  setCount(c => c + 1);
  setFlag(f => !f);
  // 只触发一次渲染
});</code></pre>

<h2>Suspense 改进</h2>
<p>Suspense 现在可以用于服务端渲染和数据获取场景，而不仅仅是代码分割：</p>
<pre><code>import { Suspense } from 'react';

function App() {
  return (
    &lt;Suspense fallback={&lt;Loading /&gt;}&gt;
      &lt;Comments /&gt;
    &lt;/Suspense&gt;
  );
}</code></pre>
<p>配合 React Server Components，Suspense 可以用声明式的方式处理异步数据，大大简化了数据获取的代码。</p>

<h2>新的 Hooks</h2>
<p>React 18 引入了几个新的 Hook：</p>
<ul>
  <li><strong>useId</strong> — 生成唯一 ID，用于无障碍属性</li>
  <li><strong>useTransition</strong> — 将某些状态更新标记为非紧急</li>
  <li><strong>useDeferredValue</strong> — 延迟更新 UI 的某个部分</li>
  <li><strong>useSyncExternalStore</strong> — 安全地订阅外部数据源</li>
</ul>

<h2>总结</h2>
<p>React 18 是一次重要的基石更新。并发特性为未来的性能优化打开了大门，而自动批处理和新的 Hooks 则让日常开发更加便捷。如果你还在使用旧版本，强烈建议升级。</p>
    `.trim(),
  },
  {
    slug: 'first-year-of-learning-programming',
    title: '学习编程的第一年',
    date: '2026-05-10',
    summary: '回顾我从零开始学习编程的第一年，分享踩过的坑、学到的经验和给新手的建议。',
    tags: ['个人成长', '编程入门', '经验分享'],
    content: `
<h2>为什么选择编程？</h2>
<p>一年前，我做出了一个改变人生的决定——学习编程。当时的我对代码一无所知，只知道互联网上的那些精美网站和 App 背后都离不开编程。带着好奇心和对创造东西的向往，我踏上了这条不归路。</p>

<h2>第一个月：从 HTML/CSS 开始</h2>
<p>我的学习路径是从前端开始的。HTML 和 CSS 是最直观的入门语言——写几行代码，刷新浏览器，就能立刻看到效果。这种即时反馈对初学者来说非常重要，它能让你保持学习的动力。</p>
<p>我记得第一次用 CSS 把一个 div 居中的时候，那种成就感无法形容。</p>

<h2>第三个月：JavaScript 和 React</h2>
<p>从静态页面到动态交互，JavaScript 是必经之路。变量、函数、DOM 操作、事件处理……概念越来越多，难度也开始上升。</p>
<p>学了 React 之后，我真正理解了"组件化"的思维方式——把复杂的 UI 拆成小的、可复用的组件。这也是为什么我在这个博客中选择了 React。</p>

<h2>踩过的坑</h2>
<ul>
  <li><strong>教程地狱</strong> — 看了无数教程，却做不出一个完整的项目。后来发现最好的学习方式就是动手做，遇到了问题再查文档。</li>
  <li><strong>急于求成</strong> — 总想一天学会所有东西。其实编程是场马拉松，每天进步一点点就够了。</li>
  <li><strong>忽视基础知识</strong> — 追框架追得太多，计算机网络、数据结构这些基础却没打好。根基不牢，后面会很吃力。</li>
</ul>

<h2>给新手的建议</h2>
<ol>
  <li>从一个小项目开始，比如个人博客或 Todo 应用</li>
  <li>学会阅读官方文档，它比大多数教程都靠谱</li>
  <li>不要害怕报错信息，它们是你的朋友</li>
  <li>加入一个社区，和其他学习者交流</li>
  <li>保持好奇心，享受写代码的乐趣</li>
</ol>

<h2>写在最后</h2>
<p>一年的时间，我从一个完全不懂编程的小白，变成了能独立搭建博客、开发小工具的开发者。这条路虽然辛苦，但每解决一个 bug、每完成一个功能，那种满足感都是实打实的。如果你也在学编程，共勉！</p>
    `.trim(),
  },
];

export function getPostBySlug(slug) {
  return posts.find((p) => p.slug === slug) ?? null;
}

export default posts;
