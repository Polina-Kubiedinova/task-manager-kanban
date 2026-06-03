<template>
   <div v-if="isOpen" class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div class="bg-slate-800 border border-slate-700 w-full max-w-md rounded-2xl p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-150">
      
      <!-- Заголовок модалки -->
      <h3 class="text-xl font-bold text-white mb-4">
         {{ isEditMode ? '✏️ Редагувати завдання' : '➕ Нове завдання' }}
      </h3>

      <!-- Форма всередині -->
      <form @submit.prevent="handleSubmit" class="space-y-4">
         <div>
            <label class="block text-xs font-bold text-slate-400 uppercase tracking-wide mb-1">Назва завдання</label>
            <input 
            v-model="form.title"
            type="text" required
            placeholder="Що потрібно зробити?" 
            class="w-full bg-slate-900 border border-slate-700 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl px-4 py-2.5 text-white placeholder-slate-500 outline-none transition"
            />
         </div>

         <div>
            <label class="block text-xs font-bold text-slate-400 uppercase tracking-wide mb-1">Опис (необов'язково)</label>
            <textarea 
            v-model="form.description"
            rows="3" 
            placeholder="Додайте деталі проєкту..." 
            class="w-full bg-slate-900 border border-slate-700 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl px-4 py-2.5 text-white placeholder-slate-500 outline-none transition resize-none"
            ></textarea>
         </div>

         <div>
            <label class="block text-xs font-bold text-slate-400 uppercase tracking-wide mb-1">Репортер (Автор)</label>
            <select v-model="form.authorId" class="w-full bg-slate-900 border border-slate-700 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl px-4 py-2 text-white outline-none transition cursor-pointer">
            <option v-for="user in activeUsers" :key="user.id" :value="user.id">
               {{ user.avatar }} {{ user.name }}
            </option>
            </select>
         </div>

      <div v-if="isEditMode" class="space-y-4 pt-2 border-t border-slate-700/40">

         <div>
            <label class="block text-xs font-bold text-slate-400 uppercase tracking-wide mb-1">Етап / Статус</label>
            <select 
            v-model="form.status"
            class="w-full bg-slate-900 border border-slate-700 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl px-4 py-2.5 text-white outline-none transition appearance-none cursor-pointer"
            >
            <option value="todo">🔵 To Do</option>
            <option value="in-progress">🟡 In Progress</option>
            <option value="done">🟢 Done</option>
            </select>
         </div>

         <div>
            <label class="block text-xs font-bold text-slate-400 uppercase tracking-wide mb-1">👤 Виконавець (Хто взяв задачу)</label>
            <select v-model="form.assigneeId" class="w-full bg-slate-900 border border-slate-700 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl px-4 py-2 text-white outline-none transition cursor-pointer">
               <option v-for="user in store.users" :key="user.id" :value="user.id">
                  {{ user.avatar }} {{ user.name }}
               </option>
            </select>
            </div>
         </div>

         <div>
            <label class="block text-xs font-bold text-slate-400 uppercase tracking-wide mb-1">Пріоритет</label>
            <div class="grid grid-cols-3 gap-2">
            <button 
               type="button"
               v-for="p in ['low', 'medium', 'high']"
               :key="p"
               @click="form.priority = p"
               class="py-2 rounded-xl text-xs font-bold uppercase tracking-wider border transition capitalize"
               :class="form.priority === p ? {
                  'bg-emerald-500/20 text-emerald-400 border-emerald-500': p === 'low',
                  'bg-amber-500/20 text-amber-400 border-amber-500': p === 'medium',
                  'bg-rose-500/20 text-rose-400 border-rose-500': p === 'high'
                  } : 'bg-slate-900/50 text-slate-400 border-slate-700 hover:border-slate-600'"
            >
               {{ p }}
            </button>
            </div>
         </div>

         <!-- Кнопки дій -->
         <div class="flex justify-end gap-3 pt-4 border-t border-slate-700/50 mt-6">
            <button 
            type="button" 
            @click="$emit('close')"
            class="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 font-semibold rounded-xl text-sm transition"
            >
            Скасувати
            </button>
            <button 
            type="submit"
            class="px-5 py-2 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold rounded-xl text-sm shadow-lg shadow-emerald-500/10 transition"
            >
            {{ isEditMode ? 'Зберегти' : 'Створити' }}
            </button>
            </div>
         </form>
      </div>
   </div>
</template>

<script setup>
import { reactive, watch, computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useTaskStore } from '../stores/taskStore'

const props = defineProps({
   isOpen: Boolean,
   isEditMode: Boolean,
   taskToEdit: Object
})

const emit = defineEmits(['close', 'submit'])
const store = useTaskStore()

const activeUsers = computed(() => {
   return (store.users?.filter(u => u.id !== 'unassigned'))
})
// Локальний стан форми всередині модалки
const form = reactive({
   title: '',
   description: '',
   priority: 'medium',
   status: 'todo',
   authorId: 'u1',
   assigneeId: 'unassigned'
})

const resetForm = () => {
   form.title = ''
   form.description = ''
   form.priority = 'medium'
   form.status = 'todo'
   form.authorId = 'u1'
   form.assigneeId = 'unassigned'
}

const handleSubmit = () => {
   emit('submit', { ...form })
   resetForm()
}

// Стежимо за тим, яку задачу передали на редагування. 
// Якщо міняється задача або відкривається режим редагування — заповнюємо форму її даними
watch(() => props.taskToEdit, (newVal) => {
   if (props.isEditMode && newVal) {
      form.title = newVal.title
      form.description = newVal.description
      form.priority = newVal.priority
      form.status = newVal.status
      form.authorId = newVal.authorId
      form.assigneeId = newVal.assigneeId
   } else {
      resetForm()
   }
}, { immediate: true })


</script>