<template>
  <section class="upload-layout">
    <div class="glass-card panel">
      <h1>上传文章</h1>
      <p>支持两种方式：手动发布，或导入本地 Markdown / TXT 文件。</p>

      <form class="form" @submit.prevent="submit">
        <label>
          标题
          <input v-model.trim="form.title" required maxlength="80" placeholder="输入文章标题" />
        </label>

        <label>
          摘要
          <input v-model.trim="form.summary" maxlength="140" placeholder="一句话简介（可选）" />
        </label>

        <label>
          标签
          <input v-model="form.tags" placeholder="例如：Vue, 前端, 生活" />
        </label>

        <label>
          内容（支持 Markdown 文本）
          <textarea v-model="form.content" rows="12" required placeholder="写下你的内容..."></textarea>
        </label>

        <label>
          上传封面图（可选）
          <input type="file" accept="image/*" @change="onCoverChange" />
        </label>

        <button class="btn-primary" type="submit">发布文章</button>
      </form>
    </div>

    <div class="glass-card panel">
      <h2>导入本地文章</h2>
      <p>选择 `.md` 或 `.txt` 文件后自动填充标题和内容，你可以再修改后发布。</p>

      <label class="dropzone" :class="{ active: dragover }" @dragover.prevent="dragover = true" @dragleave.prevent="dragover = false" @drop.prevent="onDrop">
        <input type="file" accept=".md,.txt,text/plain,text/markdown" @change="onFileChange" />
        <span>拖拽文件到这里，或点击选择文件</span>
      </label>

      <p v-if="filename" class="hint">已载入文件：{{ filename }}</p>
    </div>
  </section>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { addArticle } from '../composables/articles'

const router = useRouter()

const form = reactive({
  title: '',
  summary: '',
  tags: '',
  content: '',
  cover: ''
})

const filename = ref('')
const dragover = ref(false)

function parseTitleFromText(text) {
  const first = text.split('\n').find((line) => line.trim()) || '未命名文章'
  return first.replace(/^#+\s*/, '').slice(0, 80)
}

async function readText(file) {
  return await file.text()
}

async function onFileChange(e) {
  const file = e.target.files?.[0]
  if (file) await loadArticleFile(file)
}

async function onDrop(e) {
  dragover.value = false
  const file = e.dataTransfer.files?.[0]
  if (file) await loadArticleFile(file)
}

async function loadArticleFile(file) {
  filename.value = file.name
  const text = await readText(file)
  form.title = parseTitleFromText(text)
  form.content = text
  if (!form.summary) {
    form.summary = text.replace(/\n/g, ' ').slice(0, 120)
  }
}

function onCoverChange(e) {
  const file = e.target.files?.[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = () => {
    form.cover = String(reader.result || '')
  }
  reader.readAsDataURL(file)
}

function submit() {
  const created = addArticle({
    title: form.title,
    summary: form.summary,
    content: form.content,
    tags: form.tags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean),
    cover: form.cover
  })

  router.push(`/article/${created.id}`)
}
</script>
