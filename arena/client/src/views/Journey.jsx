import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { Loading, ErrorBox, fmtPct, pctClass, fmtNum, fmtMoney } from '../components.jsx';

const LEVELS = [
  { level: 1, title: '初入市场', xp: 0 },
  { level: 2, title: '模拟学徒', xp: 100 },
  { level: 3, title: '盘感练习生', xp: 250 },
  { level: 4, title: '风控操盘手', xp: 500 },
  { level: 5, title: '策略研究员', xp: 900 },
  { level: 6, title: '独立投资人', xp: 1500 },
];

function fmtDate(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit' });
}

export default function Journey({ profile, level, badges, notify, reloadProfile }) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [name, setName] = useState(profile?.name || '');
  const [settings, setSettings] = useState(profile?.settings || { stopLossPct: 8, takeProfitPct: 20, maxSinglePositionPct: 30 });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [resetting, setResetting] = useState(false);

  useEffect(() => {
    // 进入页面时刷新一次档案，确保数据是最新的
    api.profile().then((d) => {
      setName(d.profile.name || '');
      setSettings(d.profile.settings || settings);
      setLoading(false);
    }).catch((e) => { setError(e.message); setLoading(false); });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (profile?.name) setName(profile.name);
  }, [profile?.name]);
  useEffect(() => {
    if (profile?.settings) setSettings(profile.settings);
  }, [profile?.settings]);

  const save = async (e) => {
    e.preventDefault();
    setSaving(true); setSaved(false); setError('');
    try {
      await api.patchProfile({ name: name.trim() || profile.name, settings: {
        stopLossPct: Number(settings.stopLossPct),
        takeProfitPct: Number(settings.takeProfitPct),
        maxSinglePositionPct: Number(settings.maxSinglePositionPct),
      } });
      await reloadProfile?.();
      setSaved(true);
      notify('已保存你的交易纪律与档案');
    } catch (e2) {
      setError(e2.message);
    } finally {
      setSaving(false);
    }
  };

  const reset = async () => {
    setResetting(true);
    try {
      await api.resetProfile();
      await reloadProfile?.();
      setConfirmReset(false);
      notify('全部进度已重置，新的旅程开始了');
    } catch (e) {
      notify(e.message, 'error');
    } finally {
      setResetting(false);
    }
  };

  if (loading && !profile) return <div className="view"><Loading /></div>;

  const s = profile?.stats || {};
  const streak = profile?.streak?.current || 0;
  const unlockedCount = badges?.filter((b) => b.unlocked).length || 0;
  const runs = profile?.runs || {};

  return (
    <div className="view">
      <header className="page-head">
        <div>
          <div className="eyebrow">JOURNEY · 成长之旅</div>
          <h1>你的投资段位</h1>
          <p className="page-sub">等级不是目的，它只是把「做对的事」变成看得见的反馈：风控、纪律、复盘，每一样都比预测涨跌更值钱。</p>
        </div>
      </header>

      {error && <ErrorBox message={error} />}

      <section className="journey-hero panel">
        <div className="jh-left">
          <div className="level-badge big">
            <span className="lb-label">当前段位</span>
            <span className="level-num">Lv.{level?.level}</span>
            <span className="level-title">{level?.title}</span>
          </div>
          <div className="jh-xp">
            <div className="xp-line">
              <span>经验值 <b>{level?.xp}</b> XP</span>
              {level?.next
                ? <span>距离 Lv.{level.next.level}「{level.next.title}」还差 <b>{level.nextXp - level.xp}</b> XP</span>
                : <span>已到达最高段位</span>}
            </div>
            <div className="xp-bar"><div className="xp-fill" style={{ width: `${level?.progressPct || 0}%` }} /></div>
            <div className="jh-mini">
              <span>🔥 连续学习 <b>{streak}</b> 天{profile?.streak?.best ? `（最长 ${profile.streak.best} 天）` : ''}</span>
              <span>🏅 徽章 <b>{unlockedCount}</b> / {badges?.length || 0}</span>
              <span>🎯 完赛 <b>{s.completedRuns || 0}</b> 场</span>
            </div>
          </div>
        </div>
        <div className="jh-ladder">
          {LEVELS.map((lv) => (
            <div key={lv.level} className={`ladder-row ${level?.level === lv.level ? 'current' : ''} ${level?.level > lv.level ? 'passed' : ''}`}>
              <span className="ladder-dot" />
              <span className="ladder-lv">Lv.{lv.level}</span>
              <span className="ladder-title">{lv.title}</span>
              <span className="ladder-xp">{lv.xp} XP</span>
            </div>
          ))}
        </div>
      </section>

      <div className="journey-grid">
        <section className="panel">
          <div className="panel-head"><h3>徽章收藏墙</h3><span className="dim">已解锁 {unlockedCount} / {badges?.length || 0}</span></div>
          <div className="badge-wall">
            {badges?.map((b) => (
              <div key={b.id} className={`badge-card ${b.unlocked ? 'on' : 'off'}`}>
                <div className="bc-icon">{b.unlocked ? b.icon : '🔒'}</div>
                <div className="bc-body">
                  <b>{b.title}</b>
                  <span>{b.desc}</span>
                  {b.unlocked && b.unlockedAt && <em>解锁于 {fmtDate(b.unlockedAt)}</em>}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="panel">
          <div className="panel-head"><h3>你的战绩</h3><span className="dim">含历史挑战与自由模拟盘</span></div>
          <div className="journey-stats">
            <div><span>完赛场次</span><b>{s.completedRuns || 0}</b></div>
            <div><span>三星完赛</span><b>{s.threeStarRuns || 0}</b></div>
            <div><span>最好最大回撤</span><b>{s.maxDrawdownEver == null || s.maxDrawdownEver === 100 ? '—' : `${fmtNum(s.maxDrawdownEver, 2)}%`}</b></div>
            <div><span>模拟盘交易</span><b>{s.paperTrades || 0} 笔</b></div>
            <div><span>追高买入次数</span><b>{profile?.mistakes?.chased || 0}</b></div>
            <div><span>测验历史最佳</span><b>{profile?.quiz?.best || 0} / {profile?.quiz?.total || 26}</b></div>
          </div>
          <div className="panel-head sub"><h4>历史挑战记录</h4></div>
          {Object.keys(runs).length === 0 ? (
            <div className="panel-empty">还没有完赛记录。去挑一场历史行情，看看自己能不能在风暴里活着出来。</div>
          ) : (
            <div className="table-wrap">
              <table className="data-table">
                <thead><tr><th>挑战</th><th>最佳星级</th><th>最佳收益</th><th>超额</th><th>尝试次数</th></tr></thead>
                <tbody>
                  {Object.entries(runs).map(([id, rec]) => (
                    <tr key={id}>
                      <td><b>{id}</b></td>
                      <td>{'★'.repeat(rec.best?.stars || 0) || '—'}</td>
                      <td className={pctClass(rec.best?.returnPct)}>{rec.best ? fmtPct(rec.best.returnPct) : '—'}</td>
                      <td className={pctClass(rec.best?.alphaPct)}>{rec.best ? fmtPct(rec.best.alphaPct) : '—'}</td>
                      <td>{rec.plays}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>

      <section className="panel">
        <div className="panel-head"><h3>交易纪律与档案</h3><span className="dim">模拟盘的止损/止盈参考价会按这里的设置提示</span></div>
        <form className="journey-form" onSubmit={save}>
          <label className="field">
            <span>我的代号</span>
            <input type="text" maxLength={24} value={name} onChange={(e) => setName(e.target.value)} placeholder="给自己取个名字" />
          </label>
          <label className="field">
            <span>止损线（%）</span>
            <input type="number" min="1" max="50" step="0.5" value={settings.stopLossPct} onChange={(e) => setSettings({ ...settings, stopLossPct: e.target.value })} />
            <em>成本价回撤到这里，就该认真考虑离场</em>
          </label>
          <label className="field">
            <span>止盈线（%）</span>
            <input type="number" min="1" max="200" step="1" value={settings.takeProfitPct} onChange={(e) => setSettings({ ...settings, takeProfitPct: e.target.value })} />
            <em>提前写下的目标，能帮你对抗贪婪</em>
          </label>
          <label className="field">
            <span>单只持仓上限（%）</span>
            <input type="number" min="1" max="100" step="5" value={settings.maxSinglePositionPct} onChange={(e) => setSettings({ ...settings, maxSinglePositionPct: e.target.value })} />
            <em>不要把所有的希望押在一只股票上</em>
          </label>
          <div className="form-actions">
            <button type="submit" className="btn btn-gold" disabled={saving}>{saving ? '保存中…' : '保存设置'}</button>
            {saved && <span className="ok-mark">✓ 已保存</span>}
            <button type="button" className="btn btn-ghost danger" onClick={() => setConfirmReset(true)}>重置全部进度</button>
          </div>
        </form>
      </section>

      {confirmReset && (
        <div className="modal-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) setConfirmReset(false); }}>
          <div className="modal" role="dialog" aria-modal="true">
            <div className="modal-head"><h3>重置全部进度</h3><button className="icon-btn" onClick={() => setConfirmReset(false)}>×</button></div>
            <div className="modal-body">
              <p>这会清空等级、经验、徽章、挑战记录、自由模拟盘账户和测验成绩，且无法恢复。</p>
              <p className="dim">只是想重新开始模拟盘？那可以在模拟盘页面单独「重置账户」，不影响你的成长记录。</p>
            </div>
            <div className="modal-foot">
              <button className="btn btn-ghost" onClick={() => setConfirmReset(false)}>取消</button>
              <button className="btn btn-sell" disabled={resetting} onClick={reset}>{resetting ? '重置中…' : '确认重置'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
