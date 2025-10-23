<template>
  <p>ActualCount: {{ count }}</p>
</template>

<script setup lang="ts">
import { useCounterStore } from '@/stores/counter'

const { count } = useCounterStore()
</script>
