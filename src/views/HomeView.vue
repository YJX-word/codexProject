<template>
  <section class="hero glass-card">
    <div class="hero-text">
      <p class="eyebrow">PERSONAL WEB</p>
      <h1>我的炫酷个人网站</h1>
      <p>
        一个支持文章上传与阅读的 Vue 站点。文章保存在浏览器本地，部署简单，体验顺滑。
      </p>
      <router-link class="btn-primary" to="/upload">立即上传文章</router-link>
    </div>
  </section>

  <section class="list-head">
    <h2>最新文章</h2>
    <span>{{ articles.length }} 篇</span>
  </section>

  <section class="grid">
    <article v-for="item in articles" :key="item.id" class="article-card glass-card">
      <div class="thumb" :style="coverStyle(item.cover)"></div>
      <h3>{{ item.title }}</h3>
      <p class="summary">{{ item.summary || '暂无摘要' }}</p>
      <div class="meta">
        <time>{{ formatDate(item.createdAt) }}</time>
        <div class="tags">
          <span v-for="tag in item.tags" :key="tag">{{ tag }}</span>
        </div>
      </div>
      <router-link :to="`/article/${item.id}`" class="readmore">阅读全文</router-link>
    </article>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { getArticles } from '../composables/articles'

const articles = ref(getArticles())

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

function coverStyle(cover) {
  return cover
    ? { backgroundImage: `linear-gradient(145deg, rgba(0,0,0,.2), rgba(0,0,0,.55)), url(${cover})` }
    : { backgroundImage: 'linear-gradient(120deg, #0f7bff, #1ee5b6)' }
}
</script>
