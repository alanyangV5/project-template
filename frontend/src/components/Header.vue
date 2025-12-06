<template>
  <header class="h-16 bg-gray-900 border-b border-gray-800 flex items-center justify-between px-6 sticky top-0 z-50">
    <div class="flex items-center gap-4">
      <!-- Mobile Menu Trigger (Hidden on desktop) -->
      <button class="md:hidden p-2 text-gray-400 hover:text-white">
        <Menu class="w-6 h-6" />
      </button>
      
      <!-- Breadcrumbs or Page Title could go here -->
    </div>

    <div class="flex items-center gap-6">
      <div class="hidden md:flex items-center gap-2 bg-gray-800 px-3 py-1.5 rounded-full border border-gray-700">
        <Search class="w-4 h-4 text-gray-400" />
        <input 
          type="text" 
          placeholder="搜索创作灵感..." 
          class="bg-transparent border-none text-sm text-gray-300 placeholder-gray-500 focus:outline-none w-48"
        />
      </div>

      <div class="flex items-center gap-4">
        <button class="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-full transition-colors relative">
          <Bell class="w-5 h-5" />
          <span class="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-gray-900"></span>
        </button>

        <div class="flex items-center gap-3 pl-4 border-l border-gray-800">
          <div class="text-right hidden sm:block">
            <div class="text-sm font-medium text-white">User</div>
            <div class="text-xs text-gray-500">Pro Member</div>
          </div>
          <div class="w-9 h-9 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 p-[2px] cursor-pointer hover:scale-105 transition-transform">
            <img 
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
              alt="Avatar" 
              class="rounded-full bg-gray-900"
            />
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { Search, Bell, Menu } from 'lucide-vue-next'
</script>
