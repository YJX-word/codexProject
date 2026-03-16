<template>
  <section v-if="article" class="glass-card article-page">
    <div class="cover" :style="coverStyle(article.cover)"></div>
    <h1>{{ article.title }}</h1>

    <div class="meta-row">
      <time>{{ formatDate(article.createdAt) }}</time>
      <div class="tags">
        <span v-for="tag in article.tags" :key="tag">{{ tag }}</span>
      </div>
    </div>

    <p class="lead">{{ article.summary }}</p>

    <article class="content" v-html="renderMarkdown(article.content)"></article>
  </section>

  <section v-else class="glass-card article-page">
    <h1>文章不存在</h1>
    <router-link class="btn-primary" to="/">返回首页</router-link>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { getArticleById } from '../composables/articles'

const route = useRoute()

const article = computed(() => getArticleById(route.params.id))

function formatDate(iso) {
  return new Date(iso).toLocaleString('zh-CN')
}

function coverStyle(cover) {
  return cover
    ? { backgroundImage: `linear-gradient(145deg, rgba(0,0,0,.25), rgba(0,0,0,.6)), url(${cover})` }
    : { backgroundImage: 'linear-gradient(120deg, #0f7bff, #1ee5b6)' }
}

function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function renderMarkdown(md) {
  const safe = escapeHtml(md)
  return safe
    .replace(/^###\s+(.*)$/gm, '<h3>$1</h3>')
    .replace(/^##\s+(.*)$/gm, '<h2>$1</h2>')
    .replace(/^#\s+(.*)$/gm, '<h1>$1</h1>')
    .replace(/^>\s+(.*)$/gm, '<blockquote>$1</blockquote>')
    .replace(/^-\s+(.*)$/gm, '<li>$1</li>')
    .replace(/(<li>.*<\/li>)/gs, '<ul>$1</ul>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/^(?!<h|<u|<b|<li|<blockquote)(.+)$/gm, '<p>$1</p>')
}
</script>
