import { createRoot } from 'react-dom/client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { api } from './api.js';
import { Loading, ErrorBox } from './components.jsx';
import Dashboard from './views/Dashboard.jsx';
import Challenges from './views/Challenges.jsx';
import Challenge from './views/Challenge.jsx';
import Paper from './views/Paper.jsx';
import Journey from './views/Journey.jsx';
import Learn, { Glossary } from './views/Learn.jsx';
import Quiz from './views/Quiz.jsx';

const NAV = [
  { path: '/home', label: '总览', icon: '🏠' },
  { path: '/challenges', label: '历史挑战', icon: '🕰️' },
  { path: '/paper', label: '自由模拟盘', icon: '📈' },
  { path: '/journey', label: '成长之旅', icon: '🧭' },
  { path: '/learn', label: '投资学院', icon: '📚' },
  { path: '/glossary', label: '术语库', icon: '📖' },
  { path: '/quiz', label: '投资测验', icon: '✍️' },
];

function parseHash() {
  const raw = window.location.hash.replace(/^#/, '') || '/home';
  const [pathPart] = raw.split('?');
  const parts = pathPart.split('/').filter(Boolean);
  return { path: pathPart, parts };
}

function Toasts({ items, onDismiss }) {
  if (!items.length) return null;
  return (
    <div className="toast-wrap" aria-live="polite">
      {items.map((t) => (
        <div key={t.id} className={`toast ${t.kind === 'error' ? 'toast-error' : ''}`} onClick={() => onDismiss(t.id)}>
          {t.text}
        </div>
      ))}
    </div>
  );
}

function App() {
  const [route, setRoute] = useState(parseHash());
  const [profile, setProfile] = useState(null);
  const [level, setLevel] = useState(null);
  const [badges, setBadges] = useState([]);
  const [meta, setMeta] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toasts, setToasts] = useState([]);
  const [navOpen, setNavOpen] = useState(false);
  const toastId = useRef(0);

  const notify = useCallback((text, kind = 'info') => {
    const id = (toastId.current += 1);
    setToasts((list) => [...list.slice(-3), { id, text, kind }]);
    setTimeout(() => setToasts((list) => list.filter((t) => t.id !== id)), 4200);
  }, []);
  const dismiss = useCallback((id) => setToasts((list) => list.filter((t) => t.id !== id)), []);

  const applyProfile = useCallback((p) => {
    setProfile(p);
  }, []);

  const loadProfile = useCallback(async () => {
    try {
      const d = await api.profile();
      setProfile(d.profile);
      setLevel(d.level);
      setBadges(d.badges || []);
      setError('');
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const onHash = () => {
      setRoute(parseHash());
      setNavOpen(false);
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', onHash);
    loadProfile();
    api.meta().then(setMeta).catch(() => {});
    return () => window.removeEventListener('hashchange', onHash);
  }, [loadProfile]);

  useEffect(() => {
    // 顶栏指数每 60 秒刷新一次
    api.meta().then(setMeta).catch(() => {});
  }, []);

  const go = useCallback((path) => {
    const target = path.startsWith('#') ? path.slice(1) : path;
    if (parseHash().path === target) {
      window.scrollTo({ top: 0 });
      setNavOpen(false);
      return;
    }
    window.location.hash = target;
  }, []);

  const { path, parts } = route;
  let view = null;
  let activeNav = '/home';

  if (parts.length === 0 || parts[0] === 'home') {
    view = <Dashboard profile={profile} level={level} badges={badges} go={go} />;
  } else if (parts[0] === 'challenges') {
    view = <Challenges go={go} />;
    activeNav = '/challenges';
  } else if (parts[0] === 'challenge' && parts[1]) {
    view = <Challenge key={parts[1]} id={parts[1]} go={go} notify={notify} reloadProfile={loadProfile} />;
    activeNav = '/challenges';
  } else if (parts[0] === 'paper') {
    view = <Paper profile={profile} notify={notify} reloadProfile={loadProfile} />;
    activeNav = '/paper';
  } else if (parts[0] === 'journey') {
    view = <Journey profile={profile} level={level} badges={badges} notify={notify} reloadProfile={loadProfile} />;
    activeNav = '/journey';
  } else if (parts[0] === 'learn') {
    view = <Learn articleId={parts[1] || ''} go={go} />;
    activeNav = '/learn';
  } else if (parts[0] === 'glossary') {
    view = <Glossary go={go} />;
    activeNav = '/glossary';
  } else if (parts[0] === 'quiz') {
    view = <Quiz profile={profile} notify={notify} reloadProfile={loadProfile} go={go} />;
    activeNav = '/quiz';
  } else {
    view = (
      <div className="view">
        <ErrorBox message="这个页面不存在" />
        <button className="btn btn-gold" onClick={() => go('/home')}>回到总览</button>
      </div>
    );
  }

  const needsProfile = parts.length === 0 || parts[0] === 'home' || parts[0] === 'paper' || parts[0] === 'journey' || parts[0] === 'quiz';

  return (
    <div className="app-shell">
      <aside className={`sidebar ${navOpen ? 'open' : ''}`}>
        <button className="brand" onClick={() => go('/home')}>
          <span className="brand-mark">A</span>
          <span className="brand-text">
            <b>OpenFin</b>
            <em>ARENA · 模拟交易竞技场</em>
          </span>
        </button>
        <nav className="side-nav">
          {NAV.map((n) => (
            <button key={n.path} className={`nav-item ${activeNav === n.path ? 'active' : ''}`} onClick={() => go(n.path)}>
              <span className="nav-icon">{n.icon}</span>
              <span>{n.label}</span>
            </button>
          ))}
        </nav>
        <div className="side-foot">
          <div className="side-foot-title">今日市场</div>
          <div className={`status-dot ${meta?.status?.open ? 'live' : ''}`}>
            <i /> {meta?.status?.label || '加载中'}{meta?.status?.time ? ` · ${meta.status.time}` : ''}
          </div>
          {level && (
            <div className="side-level">
              <span>Lv.{level.level} · {level.title}</span>
              <div className="xp-bar"><div className="xp-fill" style={{ width: `${level.progressPct}%` }} /></div>
              <em>{level.xp} XP</em>
            </div>
          )}
          <div className="side-note-sm">所有行情仅为模拟交易练习使用，不构成投资建议。</div>
        </div>
      </aside>
      {navOpen && <div className="nav-mask" onClick={() => setNavOpen(false)} />}

      <div className="main-col">
        <header className="topbar">
          <button className="menu-btn" onClick={() => setNavOpen((v) => !v)} aria-label="打开导航">☰</button>
          <div className="topbar-status">
            <span className={`status-pill ${meta?.status?.open ? 'live' : ''}`}>
              <i /> {meta?.status?.label || '—'}
            </span>
            <span className="dim topbar-note">数据来源：腾讯行情 / 东方财富 · 学习用途</span>
          </div>
          <button className="user-chip" onClick={() => go('/journey')}>
            <span className="user-avatar">{(profile?.name || '探')[0]}</span>
            <span className="user-name">{profile?.name || '探险家'}</span>
            {level && <span className="user-lv">Lv.{level.level}</span>}
          </button>
        </header>

        <main className="content">
          {error && !profile && needsProfile ? (
            <div className="view"><ErrorBox message={error} onRetry={loadProfile} /></div>
          ) : loading && needsProfile && !profile ? (
            <Loading text="正在连接 OpenFin Arena…" />
          ) : (
            view
          )}
        </main>
      </div>

      <Toasts items={toasts} onDismiss={dismiss} />
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
