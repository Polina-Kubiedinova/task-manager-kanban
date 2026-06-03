<template>
   <div class="p-4 bg-slate-800 rounded-xl shadow-md border border-slate-700/50 hover:border-slate-600 transition flex flex-col gap-3 group relative">
      <!-- Пріоритет та Дата -->
      <div class="flex justify-between items-center">
      <span 
         class="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full tracking-wider"
         :class="{
            'bg-rose-500/10 text-rose-400 border border-rose-500/20': task.priority === 'high',
            'bg-amber-500/10 text-amber-400 border border-amber-500/20': task.priority === 'medium',
            'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20': task.priority === 'low'
         }"
      >
         {{ task.priority }}
      </span>
      <span class="text-[11px] text-slate-500 font-medium">{{ task.createdAt }}</span>
      </div>

      <!-- Текст задачі -->
      <div>
      <h4 class="text-base font-semibold text-white leading-snug group-hover:text-emerald-400 transition">
         {{ task.title }}
      </h4>
      <p class="text-sm text-slate-400 mt-1 line-clamp-2">
         {{ task.description || 'Немає опису...' }}
      </p>
      </div>

      <div class="flex flex-col gap-1.5 pt-2 border-t border-slate-700/30 text-xs text-slate-400">
      <div class="flex items-center gap-1.5">
         <span class="text-slate-500">Репортер:</span>
         <span class="text-slate-300 flex items-center gap-1">
            <span>{{ author.avatar }}</span> {{ author.name }}
         </span>
      </div>
      <div class="flex items-center gap-1.5">
         <span class="text-slate-500">Виконавець:</span>
         <span class="text-slate-200 font-medium flex items-center gap-1 bg-slate-900/40 px-2 py-0.5 rounded-md border border-slate-700/30">
            <span>{{ assignee.avatar }}</span> {{ assignee.name }}
         </span>
      </div>
      </div>

      <!-- Панель керування карткою (Кнопки дій) -->
      <div class="flex justify-end gap-2 mt-2 pt-2 border-t border-slate-700/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
      <button 
         @click="$emit('edit', task)"
         class="p-1.5 hover:bg-slate-700 text-slate-400 hover:text-amber-400 rounded-lg transition"
         title="Редагувати"
      >
         ✏️
      </button>
      <button 
         @click="store.deleteTask(task.id)"
         class="p-1.5 hover:bg-slate-700 text-slate-400 hover:text-rose-400 rounded-lg transition"
         title="Видалити"
      >
         🗑️
      </button>
      </div>
   </div>
</template>

<script setup>
import { computed } from 'vue'
import { useTaskStore } from '../stores/taskStore'

const props = defineProps({
   task: {
      type: Object,
      required: true
   }
})

defineEmits(['edit'])

const store = useTaskStore()
const author = computed(() => store.getUserById(props.task.authorId))
const assignee = computed(() => store.getUserById(props.task.assigneeId))
</script>