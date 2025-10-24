<template>
  <div class="flex-block">
    <div>
      <p>ActualCount: {{ count }}</p>
    </div>

    <div>
      <button @click="loadMeals">Fetch posts</button>
      <button @click="clearMeals">Clear</button>
      <div v-if="loading">Loading...</div>
      <div v-if="error">Error</div>

      <ul v-if="posts.length">
        <li v-for="post in posts" :key="post.id">
          {{ post.title }}
        </li>
      </ul>
      <p>Total meals: {{ totalPosts }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCounterStore } from '@/stores/counter'
import { usePostStore } from '@/stores/mealsStore'
import { computed, ref } from 'vue'

const store = usePostStore()

const loadMeals = () => {
  store.fetchPosts()
}

const clearMeals = () => {
  store.clearPosts()
}

const { count } = useCounterStore()

const posts = computed(() => store.posts)
const totalPosts = computed(() => store.totalPosts)
const loading = computed(() => store.loading)
const error = computed(() => store.error)
</script>

<style scoped>
.flex-block {
  display: flex;
  justify-content: space-around;
}

.flex-block > div {
  margin-right: 20px;
}
</style>
