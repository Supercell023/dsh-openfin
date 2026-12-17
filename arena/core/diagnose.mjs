// 投资体检：把交易行为翻译成分数、标签和可执行的建议。纯函数。
// 评分只用于模拟教学，不是对真实投资能力的评价。
import { clamp, round } from './util.mjs';

function score(value) {
  return Math.round(clamp(value, 0, 100));
}

export function diagnose(state, metrics) {
  const season = state.season;
  if (!season || !metrics) {
    return {
      score: 0,
      grade: '—',
      gradeLabel: '等待开户',
      dimensions: [],
      flags: [],
      tips: ['先开启一个模拟赛季，完成第一笔交易之后再来体检。'],
      coach: { text: '先想清楚为什么买，再想能承受跌多少。', tone: 'info' },
    };
  }
  const m = metrics;
  const flags = [];
  const tips = [];

  // ---- 1. 仓位与分散 ----
  let concentration;
  let concentrationNote;
  if (m.positionsCount === 0) {
    concentration = 65;
    concentrationNote = '空仓中，暂无集中度风险';
  } else if (m.largestPositionPct <= 15) {
    concentration = 95;
    concentrationNote = `最大单票占比 ${m.largestPositionPct}%，很克制`;
  } else if (m.largestPositionPct <= 25) {
    concentration = 86;
    concentrationNote = `最大单票占比 ${m.largestPositionPct}%，较稳健`;
  } else if (m.largestPositionPct <= 40) {
    concentration = 72;
    concentrationNote = `最大单票占比 ${m.largestPositionPct}%，略偏重`;
  } else if (m.largestPositionPct <= 60) {
    concentration = 52;
    concentrationNote = `最大单票占比 ${m.largestPositionPct}%，重仓`;
  } else {
    concentration = 30;
    concentrationNote = `最大单票占比 ${m.largestPositionPct}%，过度集中`;
  }
  let diversification;
  if (m.positionsCount === 0) diversification = 55;
  else if (m.positionsCount === 1) diversification = 45;
  else if (m.positionsCount === 2) diversification = 66;
  else if (m.positionsCount <= 4) diversification = 86;
  else if (m.positionsCount <= 8) diversification = 95;
  else diversification = 80; // 过度分散也会摊薄研究精力
  const positionScore = score(concentration * 0.55 + diversification * 0.45);
  const positionNote =
    m.positionsCount === 0
      ? '还没有持仓，分散度暂按中性计'
      : `持有 ${m.positionsCount} 只，最大单票 ${m.largestPositionPct}%，现金占比 ${m.cashRatio}%`;

  // ---- 2. 交易纪律 ----
  let discipline = 78;
  let disciplineNote = '常规水平';
  if (m.trades === 0) {
    discipline = 70;
    disciplineNote = '还没有成交记录，暂按中性计';
  } else {
    if (m.avgTradesPerActiveDay > 3) {
      discipline -= 22;
      disciplineNote = '交易频率明显偏高';
    } else if (m.avgTradesPerActiveDay > 1.8) {
      discipline -= 10;
      disciplineNote = '交易略频繁';
    } else {
      disciplineNote = '交易频率适中';
    }
    if (m.chaseBuys > 0) discipline -= Math.min(25, m.chaseBuys * 10);
    if (m.panicSells > 0) discipline -= Math.min(15, m.panicSells * 8);
    if (m.positionsCount > 0) {
      if (m.stopLossOrders > 0 || m.stopLossSells > 0) discipline += 8;
      else discipline -= 8;
    }
    const feeRatio = m.initialCash > 0 ? (m.totalFees / m.initialCash) * 100 : 0;
    if (feeRatio > 1) discipline -= 10;
    else if (feeRatio > 0.5) discipline -= 4;
  }
  discipline = score(discipline);

  // ---- 3. 盈亏质量 ----
  let quality;
  let qualityNote;
  if (m.sells === 0) {
    quality = 62;
    qualityNote = '还没有卖出记录，无法评估已实现盈亏';
  } else {
    const winPart = m.winRate;
    let pfPart;
    if (m.profitFactor >= 2) pfPart = 95;
    else if (m.profitFactor >= 1.5) pfPart = 85;
    else if (m.profitFactor >= 1) pfPart = 70;
    else if (m.profitFactor > 0) pfPart = 45;
    else pfPart = 35;
    quality = winPart * 0.4 + pfPart * 0.6;
    if (m.avgWin > m.avgLoss && m.avgLoss > 0) quality += 5;
    quality = score(quality);
    qualityNote = `胜率 ${m.winRate}%，盈亏比（总盈利/总亏损）${m.profitFactor === 99 ? '暂无亏损' : m.profitFactor}，均盈 ¥${m.avgWin} / 均亏 ¥${m.avgLoss}`;
  }

  // ---- 4. 风险控制 ----
  let risk = 85;
  const dd = m.maxDrawdownPct;
  if (dd > 25) risk -= 55;
  else if (dd > 15) risk -= 38;
  else if (dd > 8) risk -= 22;
  else if (dd > 3) risk -= 10;
  if (m.largestPositionPct > 50) risk -= 12;
  if (m.positionsCount > 0 && m.cashRatio < 2) risk -= 5;
  const avgLossRatio = m.initialCash > 0 ? (m.avgLoss / m.initialCash) * 100 : 0;
  if (avgLossRatio > 3) risk -= 10;
  if (m.trades > 0 && dd <= 3) risk += 5;
  risk = score(risk);
  const riskNote = `最大回撤 ${m.maxDrawdownPct}%，最大单票 ${m.largestPositionPct}%，现金占比 ${m.cashRatio}%`;

  const dimensions = [
    { key: 'risk', label: '风险控制', score: risk, note: riskNote },
    { key: 'discipline', label: '交易纪律', score: discipline, note: disciplineNote },
    { key: 'position', label: '仓位分散', score: positionScore, note: positionNote },
    { key: 'quality', label: '盈亏质量', score: quality, note: qualityNote },
  ];
  const overall = score(risk * 0.3 + discipline * 0.25 + positionScore * 0.25 + quality * 0.2);
  let grade = 'D';
  let gradeLabel = '高危操作';
  if (overall >= 85) {
    grade = 'S';
    gradeLabel = '老练稳健';
  } else if (overall >= 75) {
    grade = 'A';
    gradeLabel = '章法初成';
  } else if (overall >= 60) {
    grade = 'B';
    gradeLabel = '潜力新星';
  } else if (overall >= 45) {
    grade = 'C';
    gradeLabel = '仍需打磨';
  }

  // ---- 行为标签 ----
  if (m.positionsCount > 0 && m.largestPositionPct > 50) {
    flags.push({
      kind: 'bad',
      title: '重仓单票',
      detail: `最大持仓占比 ${m.largestPositionPct}%，一个跌停就足以让净值伤筋动骨。`,
    });
  } else if (m.positionsCount >= 3 && m.largestPositionPct <= 35) {
    flags.push({
      kind: 'good',
      title: '分散得当',
      detail: `持有 ${m.positionsCount} 只标的，最大单票占比 ${m.largestPositionPct}%。`,
    });
  }
  if (m.positionsCount === 1) {
    flags.push({ kind: 'warn', title: '只有一只持仓', detail: '单一标的的波动会直接变成你的净值波动，考虑用宽基 ETF 分散。' });
  }
  if (m.chaseBuys > 0) {
    flags.push({
      kind: 'bad',
      title: `追高买入 ${m.chaseBuys} 次`,
      detail: '买入当日涨幅已超过 5%。情绪最热的时候，往往也是风险最高的位置。',
    });
  }
  if (m.panicSells > 0) {
    flags.push({
      kind: 'warn',
      title: `恐慌卖出 ${m.panicSells} 次`,
      detail: '在当日跌幅超过 5% 时卖出。先问自己：是逻辑变了，还是只是害怕？',
    });
  }
  if (m.trades >= 10 && m.avgTradesPerActiveDay > 2) {
    flags.push({
      kind: 'warn',
      title: '交易过于频繁',
      detail: `平均每个交易日 ${m.avgTradesPerActiveDay} 笔成交，累计费用 ¥${m.totalFees}。频繁交易会被费用和情绪双重磨损。`,
    });
  }
  if (m.positionsCount > 0 && m.stopLossOrders === 0 && m.stopLossSells === 0) {
    flags.push({
      kind: 'warn',
      title: '没有止损保护',
      detail: '当前持仓没有止损单，也没有止损卖出的记录。先想好最多亏多少，再决定买多少。',
    });
  } else if (m.stopLossOrders > 0 || m.stopLossSells > 0) {
    flags.push({
      kind: 'good',
      title: '有止损预案',
      detail: m.stopLossOrders > 0 ? `当前有 ${m.stopLossOrders} 笔止损单在守候。` : '已经用止损单完成过离场，纪律在线。',
    });
  }
  if (m.sells >= 3 && m.winRate >= 60) {
    flags.push({ kind: 'good', title: '胜率不错', detail: `已完成的 ${m.sells} 笔卖出中，${m.wins} 笔盈利，胜率 ${m.winRate}%。` });
  }
  if (m.sells >= 3 && m.profitFactor >= 1.5) {
    flags.push({
      kind: 'good',
      title: '盈亏比健康',
      detail: `总盈利是总亏损的 ${m.profitFactor === 99 ? '∞' : m.profitFactor} 倍，说明赚的时候拿得住、亏的时候砍得快。`,
    });
  }
  if (m.maxDrawdownPct > 15) {
    flags.push({
      kind: 'warn',
      title: '回撤偏大',
      detail: `最大回撤 ${m.maxDrawdownPct}%。回撤 20% 需要上涨 25% 才能回本，控制回撤就是保护复利。`,
    });
  }
  if (m.activeDays >= 5 && m.alphaPct > 0) {
    flags.push({ kind: 'good', title: '跑赢基准', detail: `赛季收益 ${m.returnPct}%，沪深300 ${m.benchmark.returnPct}%，超额 +${m.alphaPct}%。` });
  } else if (m.activeDays >= 5 && m.alphaPct < -5) {
    flags.push({ kind: 'warn', title: '跑输基准', detail: `赛季收益 ${m.returnPct}%，落后沪深300 ${Math.abs(m.alphaPct)}%。` });
  }
  if (m.cashRatio > 80 && m.activeDays >= 5 && m.trades > 0) {
    flags.push({ kind: 'info', title: '现金闲置较多', detail: `现金占比 ${m.cashRatio}%。空仓等待也是策略，但长期闲置会跑不过通胀。` });
  }
  if (m.totalFees > 0 && m.initialCash > 0 && m.totalFees / m.initialCash > 0.01) {
    flags.push({ kind: 'warn', title: '费用侵蚀不可忽视', detail: `累计交易费用 ¥${m.totalFees}，已超过初始资金的 1%。` });
  }

  // ---- 建议 ----
  const has = (title) => flags.some((f) => f.title.includes(title));
  if (m.positionsCount > 0 && m.stopLossOrders === 0 && m.stopLossSells === 0) {
    tips.push('给每只持仓设一个止损条件单：先想好愿意亏多少，再决定买多少。');
  }
  if (has('追高')) tips.push('把「当日涨幅超过 5% 不追」写进纪律。错过不会亏钱，追高才会。');
  if (has('重仓')) tips.push('单票仓位尽量控制在 20%–30% 以内，避免一次看错就出局。');
  if (has('频繁')) tips.push('降低交易频率：每次下单前写一条买入理由，没有理由就不交易。');
  if (has('恐慌')) tips.push('下跌 5% 时先别急着卖，检查买入逻辑是否被破坏；如果是情绪，给它 24 小时。');
  if (has('回撤')) tips.push('把最大回撤控制在 10% 以内；连续亏损时先停手一天，写复盘再回来。');
  if (m.sells === 0 && m.trades > 0) tips.push('试着用小仓位完成一次完整的买卖，并写下复盘：为什么买、为什么卖。');
  if (m.trades === 0) tips.push('第一笔交易用总资金的 10%–20% 试水，先熟悉规则，再谈收益。');
  if (has('现金闲置')) tips.push('看不清时可以定投宽基 ETF 分批建仓；空仓等待也是策略，但不必为了满仓而交易。');
  if (tips.length === 0) {
    tips.push('保持当前节奏：仓位分散、有止损预案、追高次数少。把每次决策写进交易日记。');
    tips.push('每月复盘一次：收益来自选股、仓位还是运气？把结论写下来。');
  } else if (tips.length === 1) {
    tips.push('把每次买卖的理由写进交易日记：一个月后回看，你会更了解自己的弱点。');
  }

  // ---- 教练一句话 ----
  let coach;
  if (m.trades === 0) {
    coach = { text: '第一笔交易前，先想清楚：为什么买、错了在哪里止损。', tone: 'info' };
  } else {
    const bad = flags.find((f) => f.kind === 'bad');
    const warn = flags.find((f) => f.kind === 'warn');
    const good = flags.find((f) => f.kind === 'good');
    if (bad) coach = { text: `教练提醒：${bad.title}。${bad.detail}`, tone: 'bad' };
    else if (warn) coach = { text: `教练提醒：${warn.title}。${warn.detail}`, tone: 'warn' };
    else if (good) coach = { text: `不错，${good.title}：${good.detail} 保持这个节奏。`, tone: 'good' };
    else coach = { text: '节奏平稳。继续按计划交易，把每次决策写进日记。', tone: 'good' };
  }

  return {
    score: overall,
    grade,
    gradeLabel,
    dimensions,
    flags: flags.slice(0, 8),
    tips: tips.slice(0, 4),
    coach,
    updatedAt: new Date().toISOString(),
  };
}
