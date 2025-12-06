<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
  <div class="flex flex-col items-center justify-center h-full text-center p-4">
    <div class="text-9xl font-bold text-blue-600 mb-4">404</div>
    <h1 class="text-3xl font-bold text-white mb-4">Page Not Found</h1>
    <p class="text-gray-400 mb-8 max-w-md">
      Oops! The page you are looking for might have been removed or is temporarily unavailable.
    </p>
    <button 
      @click="router.push('/')"
      class="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
    >
      Back to Home
    </button>
  </div>
</template>
