<template>
  <div class="min-h-screen bg-slate-900 text-slate-100 p-8">
    <div class="max-w-4xl mx-auto">
      <h1 class="text-3xl font-bold text-emerald-400 mb-6">📊 Тест стору Pinia</h1>
      
      <!-- Простий лічильник загальної кількості задач -->
      <p class="text-lg mb-4 text-slate-300">
        Усього завдань у базі: <span class="font-bold text-white">{{ store.tasks.length }}</span>
      </p>

      <!-- Список задач з бази -->
      <div class="space-y-3">
        <div 
          v-for="task in store.tasks" 
          :key="task.id" 
          class="p-4 bg-slate-800 rounded-lg border-l-4"
          :class="{
            'border-emerald-500': task.status === 'done',
            'border-amber-500': task.status === 'in-progress',
            'border-blue-500': task.status === 'todo'
          }"
        >
          <div class="flex justify-between items-start">
            <div>
              <h3 class="text-xl font-semibold text-white">{{ task.title }}</h3>
              <p class="text-slate-400 text-sm mt-1">{{ task.description }}</p>
            </div>
            <button 
              @click="store.deleteTask(task.id)"
              class="px-3 py-1 bg-rose-600/20 hover:bg-rose-600 text-rose-400 hover:text-white rounded text-xs transition"
            >
              Видалити
            </button>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { useTaskStore } from './stores/taskStore'

// Підключаємо наш стор
const store = useTaskStore()
</script>