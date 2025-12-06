<template>
  <aside class="w-64 bg-gray-900 border-r border-gray-800 flex flex-col h-screen transition-all duration-300 ease-in-out">
    <div class="p-6 flex items-center gap-3">
      <div class="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
        <span class="text-white font-bold text-lg">J</span>
      </div>
      <span class="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
        即梦AI
      </span>
    </div>

    <nav class="flex-1 px-4 py-6 space-y-2">
      <router-link 
        v-for="item in navItems" 
        :key="item.path" 
        :to="item.path"
        class="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-gray-800 hover:text-white transition-all duration-200 group"
        active-class="bg-blue-600/10 text-blue-400 font-medium"
      >
        <component 
          :is="item.icon" 
          class="w-5 h-5 transition-transform group-hover:scale-110" 
        />
        <span>{{ item.name }}</span>
      </router-link>
    </nav>

    <div class="p-4 border-t border-gray-800">
      <div class="bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl p-4 border border-gray-700/50">
        <div class="flex items-center justify-between mb-2">
          <span class="text-xs font-medium text-gray-400">剩余积分</span>
          <span class="text-xs font-bold text-blue-400">850</span>
        </div>
        <div class="w-full bg-gray-700 rounded-full h-1.5 overflow-hidden">
          <div class="bg-gradient-to-r from-blue-500 to-purple-500 h-full rounded-full" style="width: 75%"></div>
        </div>
        <button class="w-full mt-3 py-2 text-xs bg-gray-700 hover:bg-gray-600 rounded-lg text-gray-300 transition-colors">
          充值会员
        </button>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { Home, Image, Video, GalleryVerticalEnd } from 'lucide-vue-next'

const navItems = [
  { name: '首页', path: '/', icon: Home },
  { name: '智能绘图', path: '/image-gen', icon: Image },
  { name: '视频生成', path: '/video-gen', icon: Video },
  { name: '灵感画廊', path: '/gallery', icon: GalleryVerticalEnd },
]
</script>
