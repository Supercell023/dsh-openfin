import { useEffect, useMemo, useState } from 'react';
import { api } from '../api.js';
import { Loading, ErrorBox, Markdown, Empty } from '../components.jsx';

const DIFFICULTY_LABEL = ['', '入门', '进阶', '硬核'];

export default function Learn({ articleId, go }) {
  if (articleId) return <Article id={articleId} go={go} />;
  return <AcademyList go={go} />;
}

function AcademyList({ go }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [section, setSection] = useState('all');
  const [query, setQuery] = useState('');

  const load = async () => {
    setLoading(true); setError('');
    try { setData(await api.academy()); } catch (e) { setError(e.message); } finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);

  const articles = useMemo(() => {
    if (!data) return [];
    const q = query.trim().toLowerCase();
    return data.articles.filter((a) => (section === 'all' || a.section === section)
      && (!q || `${a.title} ${a.dek || ''} ${(a.tags || []).join(' ')}`.toLowerCase().includes(q)));
  }, [data, section, query]);

  if (loading) return <div className="view"><Loading /></div>;
  if (error) return <div className="view"><ErrorBox message={error} onRetry={load} /></div>;

  return (
    <div className="view">
      <header className="page-head">
        <div>
          <div className="eyebrow">ACADEMY · 投资学院</div>
          <h1>看懂之后，再去下注</h1>
          <p className="page-sub">从 1987 年的黑色星期一，到 2024 年的政策转向——每一篇都用真实数据把市场的因果讲清楚。读完再去对应的历史挑战里走一遍，感觉会完全不同。</p>
        </div>
      </header>
      <div className="learn-toolbar">
        <div className="chip-row">
          {data.sections.map((sec) => (
            <button key={sec.id} className={`chip ${section === sec.id ? 'on' : ''}`} onClick={() => setSection(sec.id)}>
              {sec.label} <span className="dim">{sec.count}</span>
            </button>
          ))}
        </div>
        <input type="search" className="learn-search" placeholder="搜索标题、关键词…" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>
      {articles.length === 0 ? (
        <Empty title="没有找到相关文章" hint="换一个关键词，或者选择「全部」看看。" />
      ) : (
        <div className="article-grid">
          {articles.map((a) => (
            <button key={a.id} className="article-card" onClick={() => go(`/learn/${a.id}`)}>
              <div className="ac-top">
                <span className="ac-section">{a.sectionLabel}</span>
                <span className="ac-meta">{a.readMinutes} 分钟 · {DIFFICULTY_LABEL[a.difficulty] || '进阶'}</span>
              </div>
              <h3>{a.title}</h3>
              <p>{a.dek}</p>
              <div className="ac-tags">{(a.tags || []).slice(0, 4).map((t) => <span key={t} className="tag">{t}</span>)}</div>
              <span className="ac-go">阅读全文 →</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Article({ id, go }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true); setError('');
    try { setData(await api.article(id)); } catch (e) { setError(e.message); } finally { setLoading(false); }
  };
  useEffect(() => { load(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [id]);

  if (loading) return <div className="view"><Loading text="正在打开文章…" /></div>;
  if (error) return <div className="view"><ErrorBox message={error} onRetry={load} /><button className="btn btn-ghost" onClick={() => go('/learn')}>← 返回学院</button></div>;

  return (
    <div className="view article-view">
      <div className="crumbs"><button className="link-btn" onClick={() => go('/learn')}>← 返回学院</button></div>
      <article className="panel article-body">
        <div className="article-head">
          <span className="ac-section">{data.sectionLabel}</span>
          <h1>{data.title}</h1>
          {data.dek && <p className="article-dek">{data.dek}</p>}
          <div className="ac-meta">
            {data.readMinutes} 分钟阅读 · 难度 {DIFFICULTY_LABEL[data.difficulty] || '进阶'}
            {data.dataAsOfActual ? ` · 数据截至 ${data.dataAsOfActual}` : ''}
          </div>
          <div className="ac-tags">{(data.tags || []).map((t) => <span key={t} className="tag">{t}</span>)}</div>
        </div>
        {Array.isArray(data.points) && data.points.length > 0 && (
          <div className="article-points">
            <div className="prompt-label">读完你会明白</div>
            <ul>{data.points.map((p, i) => <li key={i}>{typeof p === 'string' ? p : p.text || p.tip || JSON.stringify(p)}</li>)}</ul>
          </div>
        )}
        <Markdown text={data.body || ''} />
      </article>
      {Array.isArray(data.related) && data.related.length > 0 && (
        <section className="panel">
          <div className="panel-head"><h3>延伸阅读</h3></div>
          <div className="related-list">
            {data.related.map((r) => {
              const rid = typeof r === 'string' ? r : r.id;
              const title = typeof r === 'string' ? r : (r.title || r.id);
              return <button key={rid} className="side-link" onClick={() => go(`/learn/${rid}`)}><span>{title}</span><span className="dim">→</span></button>;
            })}
          </div>
        </section>
      )}
    </div>
  );
}

export function Glossary({ go }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [cat, setCat] = useState('all');
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState('');
  const [limit, setLimit] = useState(40);

  const load = async () => {
    setLoading(true); setError('');
    try { setData(await api.glossary()); } catch (e) { setError(e.message); } finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);
  useEffect(() => { setLimit(40); }, [cat, query]);

  const terms = useMemo(() => {
    if (!data) return [];
    const q = query.trim().toLowerCase();
    return data.terms.filter((t) => (cat === 'all' || t.cat === cat)
      && (!q || `${t.term} ${t.alias || ''} ${t.one || ''} ${t.metaphor || ''}`.toLowerCase().includes(q)));
  }, [data, cat, query]);

  if (loading) return <div className="view"><Loading /></div>;
  if (error) return <div className="view"><ErrorBox message={error} onRetry={load} /></div>;

  return (
    <div className="view">
      <header className="page-head">
        <div>
          <div className="eyebrow">GLOSSARY · 投资术语库</div>
          <h1>把行话翻译成人话</h1>
          <p className="page-sub">{data.terms.length} 个术语，每个都有一句大白话、一个比喻、一个带数字的真实例子，以及一个「坑」。点开卡片看完整解释。</p>
        </div>
        <div className="glossary-tools">
          <input type="search" className="learn-search" placeholder="搜索术语 / 别名 / 关键词…" value={query} onChange={(e) => setQuery(e.target.value)} />
          <button className="btn btn-ghost btn-sm" onClick={() => go('/learn')}>去学院读文章 →</button>
        </div>
      </header>
      <div className="chip-row glossary-cats">
        <button className={`chip ${cat === 'all' ? 'on' : ''}`} onClick={() => setCat('all')}>全部 <span className="dim">{data.terms.length}</span></button>
        {data.categories.map((c) => (
          <button key={c.id} className={`chip ${cat === c.id ? 'on' : ''}`} onClick={() => setCat(c.id)}>
            {c.label} <span className="dim">{data.terms.filter((t) => t.cat === c.id).length}</span>
          </button>
        ))}
      </div>
      {terms.length === 0 ? (
        <Empty title="没有找到这个术语" hint="试试更短的关键词，比如「市盈」或「回撤」。" />
      ) : (
        <>
          <div className="term-grid">
            {terms.slice(0, limit).map((t) => {
              const open = openId === t.id;
              return (
                <div key={t.id} className={`term-card ${open ? 'open' : ''}`}>
                  <button className="term-head" onClick={() => setOpenId(open ? '' : t.id)}>
                    <div>
                      <b>{t.term}</b>
                      <span className="term-one">{t.one}</span>
                    </div>
                    <span className="term-toggle">{open ? '收起 −' : '展开 +'}</span>
                  </button>
                  {open && (
                    <div className="term-body">
                      {t.alias && <div className="term-alias">别名：{t.alias}</div>}
                      {t.metaphor && <p><span className="term-label">打个比方</span>{t.metaphor}</p>}
                      {t.number && <p><span className="term-label">数字说话</span>{t.number}</p>}
                      {t.pit && <p className="term-pit"><span className="term-label">别踩这个坑</span>{t.pit}</p>}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          {terms.length > limit && (
            <div className="load-more"><button className="btn btn-outline" onClick={() => setLimit((l) => l + 40)}>显示更多（还有 {terms.length - limit} 条）</button></div>
          )}
        </>
      )}
    </div>
  );
}
