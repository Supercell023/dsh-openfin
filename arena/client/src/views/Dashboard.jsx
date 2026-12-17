import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { fmtMoney, fmtPct, fmtNum, pctClass, Stars, Loading, ErrorBox } from '../components.jsx';

function greeting() {
  const h = new Date().getHours();
  if (h < 6) return '夜深了';
  if (h < 11) return '早上好';
  if (h < 14) return '中午好';
  if (h < 18) return '下午好';
  return '晚上好';
}

export default function Dashboard({ profile, level, badges, go }) {
  const [overview, setOverview] = useState(null);
  const [challenges, setChallenges] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    const load = async () => {
      try {
        const [ov, ch] = await Promise.all([api.overview(), api.challenges()]);
        if (!alive) return;
        setOverview(ov);
        setChallenges(ch.challenges);
        setError('');
      } catch (e) {
        if (alive) setError(e.message);
      } finally {
        if (alive) setLoading(false);
      }
    };
    load();
    const timer = setInterval(load, 30000);
    return () => { alive = false; clearInterval(timer); };
  }, []);

  const activeChallenge = challenges?.find((c) => c.active) || null;
  const recommended = challenges?.find((c) => !c.best) || challenges?.[0] || null;
  const unlocked = badges?.filter((b) => b.unlocked) || [];
  const paper = profile.paper || {};
  const paperEquity = paper.cash + paper.positions.reduce((s, p) => s + p.costBasis, 0);

  return (
    <div className="view dashboard">
      <section className="hero">
        <div className="hero-main">
          <div className="eyebrow">OPENFIN ARENA · 模拟交易竞技场</div>
          <h1>{greeting()}，{profile.name}</h1>
          <p className="hero-sub">把每一次出手，都当成一次学习。<span className="dim">用真实的历史行情、真实的交易规则，练出属于自己的投资纪律。</span></p>
          <div className="hero-cta">
            {activeChallenge ? (
              <button className="btn btn-gold btn-lg" onClick={() => go(`/challenge/${activeChallenge.id}`)}>
                继续「{activeChallenge.title}」 · 第 {activeChallenge.active.step + 1}/{activeChallenge.active.totalDays} 日
              </button>
            ) : recommended ? (
              <button className="btn btn-gold btn-lg" onClick={() => go(`/challenge/${recommended.id}`)}>
                {recommended.best ? '再战一场' : '开始第一场挑战'} · {recommended.title}
              </button>
            ) : null}
            <button className="btn btn-ghost btn-lg" onClick={() => go('/paper')}>打开自由模拟盘</button>
          </div>
        </div>
        <div className="hero-side">
          <div className="level-badge">
            <div className="level-num">Lv.{level.level}</div>
            <div className="level-title">{level.title}</div>
          </div>
          <div className="xp-line">
            <span>经验 {level.xp}</span>
            {level.next ? <span>距 Lv.{level.next.level} 还差 {level.nextXp - level.xp} XP</span> : <span>已满级</span>}
          </div>
          <div className="xp-bar"><div className="xp-fill" style={{ width: `${level.progressPct}%` }} /></div>
          <div className="hero-mini">
            <span>🔥 连续学习 <b>{profile.streak?.current || 0}</b> 天</span>
            <span>🏅 徽章 <b>{unlocked.length}</b>/{badges?.length || 0}</span>
            <span>🎯 完赛 <b>{profile.stats?.completedRuns || 0}</b> 场</span>
          </div>
        </div>
      </section>

      {error && <ErrorBox message={error} onRetry={() => location.reload()} />}

      <section className="section">
        <div className="section-head">
          <h2>今日市场</h2>
          {overview?.status && <span className={`status-pill ${overview.status.open ? 'live' : ''}`}>{overview.status.label} · {overview.status.date} {overview.status.time}</span>}
        </div>
        {!overview ? <Loading text="正在连接行情…" /> : (
          <div className="index-grid">
            {overview.indices.map((idx) => (
              <div key={idx.symbol} className="index-card">
                <div className="index-name">{idx.name}<span className="index-code">{idx.code}</span></div>
                <div className="index-value">{fmtNum(idx.quote?.price, 2)}</div>
                <div className="index-bottom">
                  <span className={pctClass(idx.quote?.pct)}>{fmtPct(idx.quote?.pct)}</span>
                  <span className="index-hint">实时行情</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <div className="dash-grid">
        <div className="dash-col-main">
          <section className="section">
            <div className="section-head">
              <h2>历史挑战</h2>
              <button className="link-btn" onClick={() => go('/challenges')}>查看全部 6 场 →</button>
            </div>
            {!challenges ? <Loading /> : (
              <div className="challenge-mini-grid">
                {(activeChallenge ? [activeChallenge, ...challenges.filter((c) => c.id !== activeChallenge.id)] : challenges).slice(0, 3).map((c) => (
                  <button key={c.id} className="challenge-mini" onClick={() => go(`/challenge/${c.id}`)}>
                    <div className="cm-top">
                      <span className="era-tag">{c.era}</span>
                      <span className="cm-difficulty">{'●'.repeat(Math.min(5, c.difficulty))}<span className="dim">{'●'.repeat(Math.max(0, 5 - c.difficulty))}</span></span>
                    </div>
                    <div className="cm-title">{c.title}</div>
                    <div className="cm-sub">{c.subtitle}</div>
                    <div className="cm-meta">
                      <span>{c.startDate} → {c.endDate}</span>
                      <span>{c.days} 个交易日</span>
                    </div>
                    <div className="cm-foot">
                      {c.active ? <span className="tag tag-live">进行中 · 第 {c.active.step + 1} 日</span> : c.best ? <Stars n={c.best.stars} size={14} /> : <span className="tag">未挑战</span>}
                      <span className="cm-go">进入 →</span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </section>

          <section className="section">
            <div className="section-head">
              <h2>自由模拟盘</h2>
              <button className="link-btn" onClick={() => go('/paper')}>进入模拟盘 →</button>
            </div>
            <div className="paper-teaser">
              <div>
                <div className="teaser-label">模拟账户（初始 ¥1,000,000）</div>
                <div className="teaser-value">{fmtMoney(paperEquity)}</div>
                <div className="teaser-sub">{paper.positions?.length || 0} 只持仓 · 用实时行情做市价交易，支持 T+1 与费用计算</div>
              </div>
              <div className="teaser-stats">
                <div><span>真实行情</span><b>实时</b></div>
                <div><span>交易费用</span><b>按规则计算</b></div>
                <div><span>教练点评</span><b>每笔触发</b></div>
              </div>
            </div>
          </section>
        </div>

        <div className="dash-col-side">
          <section className="side-card">
            <div className="side-card-head">
              <h3>成长足迹</h3>
              <button className="link-btn" onClick={() => go('/journey')}>全部 →</button>
            </div>
            <div className="badge-row">
              {badges?.slice(0, 6).map((b) => (
                <div key={b.id} className={`badge ${b.unlocked ? 'on' : 'off'}`} title={b.desc}>
                  <span className="badge-icon">{b.icon}</span>
                  <span className="badge-name">{b.title}</span>
                </div>
              ))}
            </div>
            <div className="side-note">已解锁 {unlocked.length} / {badges?.length || 0} 枚徽章</div>
          </section>

          <section className="side-card side-quiz">
            <div className="side-card-head"><h3>投资小测</h3></div>
            <p className="side-text">26 道题覆盖交易规则、风险、估值、配置与投资心理。答对 8 题以上解锁「知识达人」。</p>
            <div className="side-quiz-meta">历史最佳 <b>{profile.quiz?.best || 0}</b> / {profile.quiz?.total || 26}</div>
            <button className="btn btn-outline btn-sm" onClick={() => go('/quiz')}>去答题 →</button>
          </section>

          <section className="side-card">
            <div className="side-card-head"><h3>学习资料</h3></div>
            <div className="side-links">
              <button className="side-link" onClick={() => go('/learn')}><span>📚 学院文章</span><span className="dim">25 篇</span></button>
              <button className="side-link" onClick={() => go('/glossary')}><span>📖 投资术语库</span><span className="dim">293 条</span></button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
