<template>
  <div class="flex h-[calc(100vh-64px)] bg-gray-900 text-white overflow-hidden">
    <!-- Left Controls -->
    <div class="w-1/3 min-w-[350px] max-w-[500px] border-r border-gray-800 flex flex-col bg-gray-900">
      <div class="p-6 space-y-6 overflow-y-auto custom-scrollbar flex-1">
        <div>
          <h2 class="text-xl font-bold mb-4 flex items-center gap-2">
            <span class="text-blue-400">✨</span> 图像生成
          </h2>

          <!-- Prompt Input -->
          <div class="space-y-2">
            <label class="text-sm font-medium text-gray-300">提示词</label>
            <textarea
              class="w-full h-32 bg-gray-800 border border-gray-700 rounded-xl p-4 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none transition-all placeholder-gray-500"
              placeholder="描述你想要生成的画面，例如：一只赛博朋克风格的猫，霓虹灯光，雨夜..." v-model="prompt"></textarea>
          </div>
        </div>

        <!-- Settings -->
        <div class="space-y-6">
          <div class="space-y-3">
            <label class="text-sm font-medium text-gray-300">画面比例</label>
            <div class="grid grid-cols-3 gap-3">
              <button v-for="ratio in IMAGE_RATIOS" :key="ratio.value" @click="selectedRatio = ratio.value" :class="[
                'p-3 rounded-lg border text-sm flex flex-col items-center gap-2 transition-all',
                selectedRatio === ratio.value
                  ? 'bg-blue-600/20 border-blue-500 text-blue-400'
                  : 'bg-gray-800 border-gray-700 text-gray-400 hover:bg-gray-750'
              ]">
                <div :class="ratio.class" class="border-2 border-current rounded-sm"></div>
                {{ ratio.label }}
              </button>
            </div>
          </div>

          <div class="space-y-3">
            <label class="text-sm font-medium text-gray-300">风格选择</label>
            <div class="grid grid-cols-2 gap-3">
              <button v-for="style in ART_STYLES" :key="style.id" @click="selectedStyle = style.id" :class="[
                'p-3 rounded-lg border text-left transition-all',
                selectedStyle === style.id
                  ? 'bg-blue-600/20 border-blue-500 text-blue-400'
                  : 'bg-gray-800 border-gray-700 text-gray-400 hover:bg-gray-750'
              ]">
                <div class="font-medium">{{ style.name }}</div>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Generate Button -->
      <div class="p-6 border-t border-gray-800 bg-gray-900">
        <button @click="handleGenerate" :disabled="isGenerating || !prompt"
          class="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl font-bold text-lg shadow-lg shadow-blue-900/20 hover:shadow-blue-900/40 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">
          <span v-if="isGenerating" class="animate-spin">⏳</span>
          {{ isGenerating ? '生成中...' : '立即生成' }}
        </button>
      </div>
    </div>

    <!-- Right Preview -->
    <div class="flex-1 bg-gray-950 p-8 flex items-center justify-center overflow-hidden relative">
      <div
        class="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none">
      </div>

      <div v-if="!generatedImage && !isGenerating" class="text-center space-y-4 max-w-md">
        <div
          class="w-24 h-24 bg-gray-900 rounded-full mx-auto flex items-center justify-center mb-6 border border-gray-800">
          <span class="text-4xl">🎨</span>
        </div>
        <h3 class="text-xl font-semibold text-gray-300">准备开始创作</h3>
        <p class="text-gray-500">在左侧输入描述词并选择参数，点击生成按钮即可开始创作您的专属画作。</p>
      </div>

      <div v-else-if="isGenerating" class="text-center space-y-6">
        <div class="relative w-32 h-32 mx-auto">
          <div class="absolute inset-0 rounded-full border-4 border-blue-500/30 animate-pulse"></div>
          <div class="absolute inset-0 rounded-full border-t-4 border-blue-500 animate-spin"></div>
        </div>
        <p class="text-blue-400 animate-pulse">AI 正在挥洒创意...</p>
      </div>

      <div v-else class="relative group w-full h-full flex items-center justify-center">
        <img :src="generatedImage" alt="Generated Image"
          class="max-w-full max-h-full rounded-lg shadow-2xl object-contain" />
        <div
          class="absolute bottom-8 flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-4 group-hover:translate-y-0">
          <button class="p-3 bg-gray-900/90 backdrop-blur text-white rounded-full hover:bg-blue-600 transition-colors">
            ⬇️ 下载
          </button>
          <button
            class="p-3 bg-gray-900/90 backdrop-blur text-white rounded-full hover:bg-purple-600 transition-colors">
            ✨ 放大
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useGeneration } from '@/composables/useGeneration'
import { IMAGE_RATIOS, ART_STYLES } from '@/constants'

const prompt = ref('')
const selectedRatio = ref('1:1')
const selectedStyle = ref('general')

// Use Composable
const { isGenerating, generatedImage, generate } = useGeneration()

const handleGenerate = () => {
  if (!prompt.value) return

  generate({
    prompt: prompt.value,
    width: 1024,
    height: 1024,
    style: selectedStyle.value
  })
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
