<template>
  <div class="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-8">
    <div class="max-w-4xl text-center space-y-8">
      <h1 class="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
        释放你的创意无限可能
      </h1>
      <p class="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto">
        即梦AI - 新一代生成式人工智能创作平台。从文本到图像，从图像到视频，让想象力触手可及。
      </p>
      
      <div class="flex flex-col sm:flex-row gap-4 justify-center mt-12">
        <router-link 
          to="/image-gen" 
          class="px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-full font-semibold text-lg transition-all hover:scale-105 flex items-center justify-center gap-2"
        >
          <span>开始绘画</span>
          <span class="text-xl">🎨</span>
        </router-link>
        <router-link 
          to="/video-gen" 
          class="px-8 py-4 bg-purple-600 hover:bg-purple-700 rounded-full font-semibold text-lg transition-all hover:scale-105 flex items-center justify-center gap-2"
        >
          <span>生成视频</span>
          <span class="text-xl">🎬</span>
        </router-link>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 text-left">
        <div class="bg-gray-800/50 p-6 rounded-2xl border border-gray-700 hover:border-blue-500/50 transition-colors">
          <h3 class="text-xl font-bold mb-3 text-blue-400">智能绘图</h3>
          <p class="text-gray-400">输入简单的文字描述，即可生成高质量的艺术作品、写实照片或二次元插画。</p>
        </div>
        <div class="bg-gray-800/50 p-6 rounded-2xl border border-gray-700 hover:border-purple-500/50 transition-colors">
          <h3 class="text-xl font-bold mb-3 text-purple-400">视频生成</h3>
          <p class="text-gray-400">让静止的画面动起来。上传图片或输入提示词，生成流畅生动的短视频。</p>
        </div>
        <div class="bg-gray-800/50 p-6 rounded-2xl border border-gray-700 hover:border-green-500/50 transition-colors">
          <h3 class="text-xl font-bold mb-3 text-green-400">灵感画廊</h3>
          <p class="text-gray-400">探索社区优秀作品，获取创作灵感，学习优秀的提示词写法。</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Home View Logic
</script>
