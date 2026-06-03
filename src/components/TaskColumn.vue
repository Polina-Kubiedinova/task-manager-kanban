<template>
   <div class="flex flex-col bg-slate-900/50 rounded-2xl border border-slate-800 p-4 h-[calc(100vh-180px)] min-w-[280px]">
      
      <div class="flex justify-between items-center mb-4 px-1">
      <div class="flex items-center gap-2">
         <span 
            class="w-2 h-2 rounded-full"
            :class="{
            'bg-blue-400': status === 'todo',
            'bg-amber-400': status === 'in-progress',
            'bg-emerald-400': status === 'done'
            }"
         ></span>
         <h3 class="font-bold text-slate-200 uppercase tracking-wider text-sm">{{ title }}</h3>
      </div>
      <span class="bg-slate-800 text-slate-400 text-xs px-2.5 py-0.5 rounded-full font-bold">
         {{ localTasks.length }}
      </span>
      </div>

      <VueDraggable
      v-model="localTasks"
      group="tasks"
      :animation="150"
      ghost-class="opacity-40"
      class="flex flex-col gap-3 overflow-y-auto pr-1 flex-grow min-h-[150px]" 
      >
      <TaskCard 
         v-for="task in localTasks" 
         :key="task.id" 
         :task="task" 
         @edit="$emit('editTask', $event)"
      />
      
      <div 
         v-if="localTasks.length === 0" 
         class="flex flex-col items-center justify-center border-2 border-dashed border-slate-800/60 rounded-xl p-8 text-center text-slate-600 h-32 pointer-events-none"
      >
         <p class="text-xs">Перетягніть задачу сюди</p>
      </div>
      </VueDraggable>
      </div>
</template>

<script setup>
import { computed } from 'vue'
import { VueDraggable } from 'vue-draggable-plus'
import { useTaskStore } from '../stores/taskStore'
import TaskCard from './TaskCard.vue'

const props = defineProps({
   title: {
      type: String,
      required: true
   },
   status: {
      type: String,
      required: true
   },
   tasks: {
      type: Array,
      required: true
   }
})

defineEmits(['editTask'])
const store = useTaskStore()

// 1. Створюємо цифровий індекс для кожного пріоритету.
// Чим менше число, тим вище задача буде у списку (сорт від меншого до більшого)
const priorityWeight = {
   high: 1,
   medium: 2,
   low: 3
}

// 2. Модифікуємо наше двонаправлене computed-властивість
const localTasks = computed({
   get() {
    // Створюємо копію масиву через [...props.tasks] (щоб не мутувати пропси напряму) 
    // і сортуємо її за вагою пріоритетів перед відображенням
      return [...props.tasks].sort((a, b) => {
      const weightA = priorityWeight[a.priority] || 2
      const weightB = priorityWeight[b.priority] || 2
      return weightA - weightB
      })
   },
   set(newValue) {
    // Коли перетягуємо картку, ми відправляємо новий масив у стор Pinia,
    // де він збережеться. При наступному рендерингу геттер знову все гарно відсортує.
      store.updateColumnTasks(props.status, newValue)
   }
})
</script>