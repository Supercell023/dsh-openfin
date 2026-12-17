import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { Loading, ErrorBox, Modal, Stars } from '../components.jsx';

function scoreComment(score, total) {
  const pct = total ? score / total : 0;
  if (pct >= 0.9) return { title: '教科书级别', text: '你对规则、风险与估值的理解已经相当扎实。接下来最难的是——在真金白银的波动里仍然照做。' };
  if (pct >= 0.6) return { title: '底子不错', text: '大方向清楚，但还有几个盲区。把错题对应的术语翻出来看一看，比直接再考一次更有用。' };
  if (pct >= 0.3) return { title: '还在路上', text: '别急，这些题就是为了让你错。记住错的那几道，再去术语库查一遍，投资本来就是从亏小钱学起。' };
  return { title: '从零开始不丢人', text: '没有人天生懂市盈率和回撤。先把术语库里的基础概念过一遍，再回来——你会发现自己能看懂题目了。' };
}

export default function Quiz({ profile, notify, reloadProfile, go }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [newBadges, setNewBadges] = useState([]);

  const load = async () => {
    setLoading(true); setError('');
    try { setData(await api.quiz()); } catch (e) { setError(e.message); } finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);

  const total = data?.total || 0;
  const answered = Object.keys(answers).length;

  const submit = async () => {
    if (answered < total) { setErr(`还有 ${total - answered} 道题没有作答，全部答完再交卷。`); return; }
    setBusy(true); setErr('');
    try {
      const res = await api.submitQuiz(answers);
      setResult(res);
      setNewBadges(res.newlyUnlocked || []);
      await reloadProfile?.();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (e) {
      setErr(e.message);
    } finally {
      setBusy(false);
    }
  };

  const retry = () => { setResult(null); setAnswers({}); setNewBadges([]); setErr(''); window.scrollTo({ top: 0 }); };

  if (loading) return <div className="view"><Loading text="正在准备试卷…" /></div>;
  if (error) return <div className="view"><ErrorBox message={error} onRetry={load} /></div>;

  const cats = data.categories || [];
  const byCat = (catId) => data.questions.filter((q) => q.cat === catId);

  if (result) {
    const comment = scoreComment(result.score, result.total);
    const detail = new Map(result.details.map((d) => [d.id, d]));
    return (
      <div className="view">
        <header className="page-head">
          <div>
            <div className="eyebrow">QUIZ · 投资人测验</div>
            <h1>交卷了</h1>
          </div>
        </header>
        <section className="panel quiz-result">
          <div className="qr-score">
            <div className="qr-num">{result.score}<span> / {result.total}</span></div>
            <Stars n={result.score >= 12 ? 3 : result.score >= 8 ? 2 : result.score >= 4 ? 1 : 0} size={28} />
          </div>
          <div className="qr-body">
            <h2>{comment.title}</h2>
            <p>{comment.text}</p>
            <div className="qr-meta">
              <span>本局经验 <b>+{result.xpGained} XP</b></span>
              <span>历史最佳 <b>{result.best} / {result.total}</b></span>
            </div>
            {newBadges.length > 0 && (
              <div className="qr-badges">🏅 新解锁：{newBadges.map((b) => <span key={b.id} className="reward-badge">{b.icon} {b.title}</span>)}</div>
            )}
            <div className="qr-actions">
              <button className="btn btn-gold" onClick={retry}>再考一次</button>
              <button className="btn btn-ghost" onClick={() => go('/journey')}>查看成长档案 →</button>
            </div>
          </div>
        </section>

        <section className="panel">
          <div className="panel-head"><h3>逐题解析</h3><span className="dim">红色是你的错选，绿色是正确答案</span></div>
          <ol className="review-list">
            {data.questions.map((q, idx) => {
              const d = detail.get(q.id);
              if (!d) return null;
              return (
                <li key={q.id} className={`review-item ${d.correct ? 'ok' : 'no'}`}>
                  <div className="ri-head">
                    <span className={`ri-mark ${d.correct ? 'ok' : 'no'}`}>{d.correct ? '✓' : '✗'}</span>
                    <b>{idx + 1}. {q.q}</b>
                  </div>
                  <div className="ri-options">
                    {q.options.map((opt, i) => (
                      <span key={i} className={`ri-opt ${i === d.answer ? 'correct' : ''} ${i === d.given && !d.correct ? 'wrong' : ''}`}>
                        {String.fromCharCode(65 + i)}. {opt}
                        {i === d.answer && <em>正确答案</em>}
                        {i === d.given && d.correct && <em>你的选择</em>}
                        {i === d.given && !d.correct && <em>你的选择</em>}
                      </span>
                    ))}
                  </div>
                  {d.explain && <div className="ri-explain">💡 {d.explain}</div>}
                </li>
              );
            })}
          </ol>
        </section>
      </div>
    );
  }

  return (
    <div className="view">
      <header className="page-head">
        <div>
          <div className="eyebrow">QUIZ · 投资人测验</div>
          <h1>{total} 道题，看看你的投资常识到了哪一关</h1>
          <p className="page-sub">
            覆盖交易规则、风险控制、估值基础与资产配置。每题答对 5 XP，一次答对 8 题以上解锁「知识达人」。
            {profile?.quiz?.best ? ` 你的历史最佳：${profile.quiz.best} / ${total}。` : ''}
          </p>
        </div>
        <div className="quiz-progress">
          <span>已作答 <b>{answered}</b> / {total}</span>
          <div className="xp-bar"><div className="xp-fill" style={{ width: `${total ? (answered / total) * 100 : 0}%` }} /></div>
        </div>
      </header>

      {cats.map((cat) => (
        <section key={cat.id} className="panel quiz-section">
          <div className="panel-head"><h3>{cat.icon} {cat.label}</h3><span className="dim">{byCat(cat.id).length} 题</span></div>
          <div className="quiz-list">
            {byCat(cat.id).map((q) => {
              const globalIdx = data.questions.findIndex((x) => x.id === q.id) + 1;
              const picked = answers[q.id];
              return (
                <div key={q.id} className="quiz-item">
                  <div className="qi-title">
                    <span className="qi-num">{globalIdx}</span>
                    <b>{q.q}</b>
                    {q.difficulty && <span className="qi-diff">{['', '入门', '进阶', '硬核'][q.difficulty] || '进阶'}</span>}
                  </div>
                  <div className="qi-options">
                    {q.options.map((opt, i) => (
                      <label key={i} className={`qi-option ${picked === i ? 'on' : ''}`}>
                        <input
                          type="radio"
                          name={`q-${q.id}`}
                          checked={picked === i}
                          onChange={() => { setAnswers({ ...answers, [q.id]: i }); setErr(''); }}
                        />
                        <span className="opt-letter">{String.fromCharCode(65 + i)}</span>
                        <span>{opt}</span>
                      </label>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}

      {err && <div className="inline-error">⚠️ {err}</div>}
      <div className="quiz-submit">
        <button className="btn btn-gold btn-lg" disabled={busy} onClick={submit}>{busy ? '正在批改…' : `交卷（已答 ${answered} / ${total}）`}</button>
        <span className="dim">交卷后可以看到每道题的解析，并计入成长经验。</span>
      </div>
    </div>
  );
}
