import { useEffect, useState } from 'react';

type MediumItem = {
  title: string;
  link: string;
  pubDate: string;
  description: string;
  categories?: string[];
};

type MediumPost = {
  title: string;
  link: string;
  summary: string;
  date: string;
  icon: string;
};

const MEDIUM_FEED =
  'https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@viplav.fauzdar';

const FALLBACK_POSTS: MediumPost[] = [
  {
    title: 'Vibe Coding vs Enterprise Reality',
    summary: 'Why shipping prod-grade AI needs tests, CI, and guardrails — not vibes.',
    link: 'https://medium.com/@viplav.fauzdar',
    date: 'Keep shipping with discipline',
    icon: '🧪',
  },
  {
    title: 'Running LLMs Locally with Ollama',
    summary: 'From download to agents: models, prompts, and practical benchmarks.',
    link: 'https://medium.com/@viplav.fauzdar',
    date: 'Hands-on with local inference',
    icon: '🖥️',
  },
  {
    title: 'Building an AI Trading Bot (MVP)',
    summary: 'Backtests, live inference, and controlled automation with Streamlit.',
    link: 'https://medium.com/@viplav.fauzdar',
    date: 'AI meets markets',
    icon: '📈',
  },
  {
    title: 'Spring Boot + Prometheus + Grafana',
    summary: 'Metrics that matter, shipped with a minimal setup you can trust.',
    link: 'https://medium.com/@viplav.fauzdar',
    date: 'Keep ops observant',
    icon: '🧰',
  },
  {
    title: 'HVAC Condenser Motor: a Funny Postmortem',
    summary: 'Because sometimes the most agentic thing is a wrench.',
    link: 'https://medium.com/@viplav.fauzdar',
    date: 'Make it practical',
    icon: '🛠️',
  },
];

const stripHtml = (value: string) => value.replace(/<[^>]+>/g, '');

const summarize = (value: string, words = 26) => {
  const clean = stripHtml(value).replace(/\s+/g, ' ').trim();
  const parts = clean.split(' ');
  if (parts.length <= words) return clean;
  return `${parts.slice(0, words).join(' ')}…`;
};

const ICON_PALETTE = ['🧠', '🚀', '📈', '🛠️', '📝', '⚙️'];

const shapeMediumPost = (item: MediumItem, index: number): MediumPost => ({
  title: item.title,
  link: item.link,
  summary: summarize(item.description),
  date: new Date(item.pubDate).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }),
  icon: ICON_PALETTE[index % ICON_PALETTE.length],
});

const Writing = () => {
  const [posts, setPosts] = useState<MediumPost[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    let ignore = false;
    const fetchPosts = async () => {
      try {
        const response = await fetch(MEDIUM_FEED);
        if (!response.ok) throw new Error('Unable to fetch Medium feed.');
        const data = await response.json();
        if (!data?.items) throw new Error('Invalid Medium response.');
        const list = (data.items as MediumItem[])
          .slice(0, 6)
          .map((item, index) => shapeMediumPost(item, index));
        if (!ignore) {
          setPosts(list);
          setStatus('ready');
        }
      } catch (error) {
        console.warn('Medium feed error:', error);
        if (!ignore) {
          setStatus('error');
        }
      }
    };

    fetchPosts();
    return () => {
      ignore = true;
    };
  }, []);

  const showPosts = status === 'ready';
  const showFallback = status === 'error';

  const renderCard = (post: MediumPost, key?: string) => (
    <article
      key={key ?? post.link}
      className="bg-slate-800/80 border border-slate-700 rounded-xl overflow-hidden shadow-xl card-hover group"
    >
      <div className="h-1 bg-gradient-to-r from-indigo-400 via-purple-500 to-blue-500 group-hover:h-2 transition-all duration-300" />
      <div className="p-6 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="text-2xl">{post.icon}</span>
          <span className="text-xs text-slate-400">{post.date}</span>
        </div>
        <a
          href={post.link}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-white text-lg leading-tight hover:text-indigo-300 transition-colors"
        >
          {post.title}
        </a>
        <p className="text-sm text-slate-300 leading-relaxed flex-1">{post.summary}</p>
        <div>
          <a
            href={post.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-300 hover:text-indigo-200"
          >
            Read on Medium →
          </a>
        </div>
      </div>
    </article>
  );

  const renderGrid = (list: MediumPost[], testId?: string) => (
    <div
      className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto"
      data-testid={testId}
    >
      {list.map((post) => renderCard(post, `${post.link}-${post.title}`))}
    </div>
  );

  const renderSkeletonGrid = () => (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
      {Array.from({ length: 3 }).map((_, idx) => (
        <div
          key={`skeleton-${idx}`}
          className="bg-slate-800/80 border border-slate-700 rounded-xl p-6 shadow-xl space-y-4 animate-pulse"
        >
          <div className="flex items-center justify-between">
            <span className="h-6 w-6 rounded-full bg-slate-700" />
            <span className="h-3 w-16 rounded bg-slate-700" />
          </div>
          <span className="block h-4 w-3/4 rounded bg-slate-700" />
          <span className="block h-3 w-full rounded bg-slate-700" />
          <span className="block h-3 w-5/6 rounded bg-slate-700" />
          <span className="block h-3 w-1/3 rounded bg-slate-700" />
        </div>
      ))}
    </div>
  );

  return (
    <section id="writing" className="section-padding bg-slate-900">
      <div className="container mx-auto px-6">
        <h2 className="mt-3 text-center text-4xl font-bold gradient-text">Recent Writing &amp; Talks</h2>
        <p className="mt-4 text-center text-slate-400 mb-12 max-w-2xl mx-auto">
          Medium deep-dives, talks, and field-notes on shipping secure agents, resilient APIs, and systems that
          actually run in production.
        </p>

        <div aria-live="polite" aria-busy={status === 'loading'}>
          {status === 'loading' && renderSkeletonGrid()}
          {showPosts && renderGrid(posts)}
          {showFallback && renderGrid(FALLBACK_POSTS, 'writing-fallback')}
        </div>

        <div className="mt-10 text-center">
          <a
            href="https://medium.com/@viplav.fauzdar"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-300 hover:text-white transition-colors"
          >
            View all on Medium
          </a>
        </div>
      </div>
    </section>
  );
};

export default Writing;
