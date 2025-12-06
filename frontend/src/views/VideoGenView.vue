<template>
  <div class="flex h-[calc(100vh-64px)] bg-gray-900 text-white overflow-hidden">
    <!-- Left Controls -->
    <div class="w-1/3 min-w-[350px] max-w-[500px] border-r border-gray-800 flex flex-col bg-gray-900">
      <div class="p-6 space-y-6 overflow-y-auto custom-scrollbar flex-1">
        <div>
          <h2 class="text-xl font-bold mb-4 flex items-center gap-2">
            <span class="text-purple-400">🎬</span> 视频生成
          </h2>
          
          <!-- Mode Selection -->
          <div class="flex p-1 bg-gray-800 rounded-lg mb-6">
            <button 
              @click="mode = 'text'"
              :class="[
                'flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all',
                mode === 'text' ? 'bg-gray-700 text-white shadow-sm' : 'text-gray-400 hover:text-gray-200'
              ]"
            >
              文生视频
            </button>
            <button 
              @click="mode = 'image'"
              :class="[
                'flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all',
                mode === 'image' ? 'bg-gray-700 text-white shadow-sm' : 'text-gray-400 hover:text-gray-200'
              ]"
            >
              图生视频
            </button>
          </div>

          <!-- Input Area -->
          <div class="space-y-4">
            <div v-if="mode === 'image'" class="space-y-2">
              <label class="text-sm font-medium text-gray-300">参考图片</label>
              <div class="border-2 border-dashed border-gray-700 rounded-xl p-8 text-center hover:border-purple-500/50 transition-colors cursor-pointer bg-gray-800/50">
                <span class="text-2xl mb-2 block">🖼️</span>
                <span class="text-sm text-gray-400">点击上传参考图片</span>
              </div>
            </div>

            <div class="space-y-2">
              <label class="text-sm font-medium text-gray-300">提示词</label>
              <textarea 
                class="w-full h-32 bg-gray-800 border border-gray-700 rounded-xl p-4 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none resize-none transition-all placeholder-gray-500"
                placeholder="描述视频内容，例如：海浪拍打着沙滩，夕阳西下，电影质感..."
                v-model="prompt"
              ></textarea>
            </div>
          </div>
        </div>

        <!-- Settings -->
        <div class="space-y-6">
          <div class="space-y-3">
            <label class="text-sm font-medium text-gray-300">视频时长</label>
            <div class="flex gap-3">
              <button 
                v-for="d in durations" 
                :key="d"
                @click="duration = d"
                :class="[
                  'flex-1 py-2 px-3 rounded-lg border text-sm transition-all',
                  duration === d 
                    ? 'bg-purple-600/20 border-purple-500 text-purple-400' 
                    : 'bg-gray-800 border-gray-700 text-gray-400 hover:bg-gray-750'
                ]"
              >
                {{ d }}秒
              </button>
            </div>
          </div>

          <div class="space-y-3">
            <label class="text-sm font-medium text-gray-300">运镜方式</label>
            <select class="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-sm text-gray-300 focus:ring-2 focus:ring-purple-500 outline-none">
              <option>默认 (自动)</option>
              <option>水平平移</option>
              <option>垂直平移</option>
              <option>推近</option>
              <option>拉远</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Generate Button -->
      <div class="p-6 border-t border-gray-800 bg-gray-900">
        <button 
          @click="generateVideo"
          :disabled="isGenerating || !prompt"
          class="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-bold text-lg shadow-lg shadow-purple-900/20 hover:shadow-purple-900/40 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <span v-if="isGenerating" class="animate-spin">⏳</span>
          {{ isGenerating ? '生成中...' : '生成视频' }}
        </button>
      </div>
    </div>

    <!-- Right Preview -->
    <div class="flex-1 bg-gray-950 p-8 flex items-center justify-center overflow-hidden relative">
      <div class="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
      
      <div v-if="!generatedVideo && !isGenerating" class="text-center space-y-4 max-w-md">
        <div class="w-24 h-24 bg-gray-900 rounded-full mx-auto flex items-center justify-center mb-6 border border-gray-800">
          <span class="text-4xl">🎬</span>
        </div>
        <h3 class="text-xl font-semibold text-gray-300">开始视频创作</h3>
        <p class="text-gray-500">支持文生视频和图生视频，让您的创意动起来。</p>
      </div>

      <div v-else-if="isGenerating" class="text-center space-y-6">
        <div class="relative w-32 h-32 mx-auto">
          <div class="absolute inset-0 rounded-full border-4 border-purple-500/30 animate-pulse"></div>
          <div class="absolute inset-0 rounded-full border-t-4 border-purple-500 animate-spin"></div>
        </div>
        <div class="space-y-2">
          <p class="text-purple-400 animate-pulse font-medium">正在渲染视频帧...</p>
          <p class="text-gray-600 text-sm">预计剩余时间: 15s</p>
        </div>
      </div>

      <div v-else class="relative group w-full max-w-4xl aspect-video bg-black rounded-xl overflow-hidden shadow-2xl border border-gray-800">
        <div class="absolute inset-0 flex items-center justify-center bg-gray-900">
          <span class="text-6xl opacity-50">▶️</span>
        </div>
        <!-- Placeholder for video player -->
        <div class="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
          <div class="flex justify-between items-center">
            <h4 class="font-medium truncate pr-4">{{ prompt }}</h4>
            <div class="flex gap-3">
              <button class="p-2 hover:bg-white/20 rounded-lg transition-colors">⬇️</button>
              <button class="p-2 hover:bg-white/20 rounded-lg transition-colors">🔄</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const mode = ref('text')
const prompt = ref('')
const isGenerating = ref(false)
const generatedVideo = ref(false)
const duration = ref(2)
const durations = [2, 4, 8]

const generateVideo = async () => {
  if (!prompt.value) return
  
  isGenerating.value = true
  generatedVideo.value = false
  
  // Simulate API call
  setTimeout(() => {
    generatedVideo.value = true
    isGenerating.value = false
  }, 3000)
}
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #374151;
  border-radius: 3px;
}
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: #4B5563;
}
</style>
