const STORAGE_KEY = 'neonfolio-articles'

function getSeedArticles() {
  return [
    {
      id: crypto.randomUUID(),
      title: '欢迎来到我的赛博空间',
      summary: '这是一个用 Vue 构建的炫酷个人站，支持本地上传文章与阅读。',
      content: '## 你好，未来读者\n\n这里是我的个人网站。你可以上传 Markdown 或 TXT 文章，也可以直接在线发布。\n\n- 支持本地持久化\n- 支持标签和封面\n- 支持移动端浏览\n',
      tags: ['Vue', '个人网站', '作品集'],
      createdAt: new Date().toISOString(),
      cover: ''
    }
  ]
}

export function getArticles() {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) {
    const seed = getSeedArticles()
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seed))
    return seed
  }

  try {
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) throw new Error('Invalid format')
    return parsed
  } catch {
    const seed = getSeedArticles()
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seed))
    return seed
  }
}

export function saveArticles(articles) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(articles))
}

export function addArticle(article) {
  const articles = getArticles()
  const next = [{ ...article, id: crypto.randomUUID(), createdAt: new Date().toISOString() }, ...articles]
  saveArticles(next)
  return next[0]
}

export function getArticleById(id) {
  return getArticles().find((a) => a.id === id)
}
