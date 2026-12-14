/**
 * Lightweight, deterministic takes on the flash-news feed.
 *
 * No model call and no extra network request: headlines are bucketed by
 * keyword and scored with a tiny bull/bear lexicon. It is a reading aid, not
 * investment advice — the hints say so in the UI.
 */
const TOPICS = [
  {
    id: 'policy',
    keywords: ['央行', '证监会', '国务院', '发改委', '财政部', '政策', '监管', '降准', '降息', '会议', '条例', '意见', '规划'],
  },
  {
    id: 'market',
    keywords: ['A股', '沪指', '深成指', '创业板', '科创', '港股', '恒生', '美股', '指数', '涨停', '跌停', '北向', '成交额', '基金', '债市', '期货', '黄金', '汇率'],
  },
  {
    id: 'tech',
    keywords: ['AI', '人工智能', '大模型', '算力', '芯片', '半导体', '机器人', '新能源', '光伏', '锂电', '储能', '自动驾驶', '低空经济', '卫星', '量子'],
  },
  {
    id: 'company',
    keywords: ['公司', '集团', '股份', '业绩', '营收', '净利', '回购', '增持', '减持', '中标', '签约', '并购', '重组', '上市', 'IPO', '分红', '高管', '董事长', '公告'],
  },
  {
    id: 'global',
    keywords: ['美国', '美联储', '欧洲', '欧元区', '日本', '英国', '俄罗斯', '乌克兰', '关税', '原油', 'OPEC', '中东', '以色列', '伊朗', '全球', '海外'],
  },
]

const POSITIVE = ['上涨', '大涨', '涨停', '反弹', '回暖', '增长', '增持', '回购', '利好', '突破', '创新高', '新高', '盈利', '扭亏', '超预期', '上调', '获批', '中标', '签约', '降准', '降息', '扩张', '提速', '丰收', '走强', '拉升']
const NEGATIVE = ['下跌', '大跌', '跌停', '重挫', '下滑', '亏损', '减持', '利空', '调查', '处罚', '违规', '警示', '诉讼', '违约', '退市', '下修', '下调', '裁员', '终止', '延期', '风险', '走弱', '跳水', '解禁', '新低']

export const NEWS_TOPIC_IDS = ['all', ...TOPICS.map((topic) => topic.id)]

export function newsTopic(headline) {
  const text = String(headline || '')
  for (const topic of TOPICS) {
    if (topic.keywords.some((keyword) => text.includes(keyword))) return topic.id
  }
  return 'other'
}

export function newsSentiment(headline) {
  const text = String(headline || '')
  let score = 0
  for (const word of POSITIVE) if (text.includes(word)) score += 1
  for (const word of NEGATIVE) if (text.includes(word)) score -= 1
  if (score > 0) return 'positive'
  if (score < 0) return 'negative'
  return 'neutral'
}

export function analyzeNews(items) {
  const list = Array.isArray(items) ? items : []
  const withMeta = list.map((item, index) => ({
    item,
    index,
    topic: newsTopic(item && item.title),
    sentiment: newsSentiment(item && item.title),
  }))
  const topics = {}
  const sentiments = { positive: 0, negative: 0, neutral: 0 }
  for (const entry of withMeta) {
    topics[entry.topic] = (topics[entry.topic] || 0) + 1
    sentiments[entry.sentiment] += 1
  }
  return { withMeta, topics, sentiments }
}

export function topicLabelKey(id) {
  return id === 'all' ? 'news.topics.all' : id === 'other' ? 'news.topics.other' : 'news.topics.' + id
}
