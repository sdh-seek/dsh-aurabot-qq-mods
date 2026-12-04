// 挑表情：这是整个模块唯一的「判断」，单独放出来方便测。

/** 在 0..n-1 里取一个下标；random() 返回 1 也不会越界。 */
function pickIndex(n, random) {
  const r = Number(random())
  const i = Math.floor((Number.isFinite(r) ? Math.min(Math.max(r, 0), 0.999999) : 0) * n)
  return Math.min(Math.max(i, 0), n - 1)
}

/**
 * 从池子里挑一个表情编号。
 *
 * 规则（按顺序）：
 *   1. 最近用过的（recent）不要，和她这次写的那个（current）也不要；
 *   2. 都排干净了就退一步：只要不是 current 就行——至少「有变化」；
 *   3. 池子里只有一个、而且就是 current，保持原样（宁可不换，也不换成本不认识的）。
 *
 * 全部返回字符串编号，和 OneBot 消息段里的 data.id 一致。
 */
export function chooseFace({ pool, recent = [], current = '', random = Math.random } = {}) {
  const ids = (Array.isArray(pool) ? pool : []).map(String).filter(Boolean)
  if (!ids.length) return String(current ?? '')
  const cur = String(current ?? '')
  const recentSet = new Set((Array.isArray(recent) ? recent : []).map(String))
  const fresh = ids.filter((id) => id !== cur && !recentSet.has(id))
  if (fresh.length) return fresh[pickIndex(fresh.length, random)]
  const other = ids.filter((id) => id !== cur)
  if (other.length) return other[pickIndex(other.length, random)]
  return ids.includes(cur) ? cur : ids[0]
}
