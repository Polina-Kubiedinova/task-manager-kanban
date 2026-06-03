<template>
  <div class="min-h-screen bg-slate-950 text-slate-100 antialiased font-sans">
    
    <header class="border-b border-slate-800/80 bg-slate-900/40 backdrop-blur-md sticky top-0 z-40">
      <div class="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center gap-4">
        <div class="flex items-center gap-3 shrink-0">
          <span class="text-2xl">⚡</span>
          <h1 class="text-xl font-black bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent tracking-tight">
            Jira-Mini Kanban
          </h1>
        </div>

        <div class="max-w-md w-full relative hidden sm:block">
          <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-sm">🔍</span>
          <input 
            v-model="searchQuery"
            type="text" 
            placeholder="Швидкий пошук задач за назвою..."
            class="w-full bg-slate-900/80 border border-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl pl-10 pr-4 py-1.5 text-sm text-white placeholder-slate-500 outline-none transition"
          />
        </div>

        <button 
          @click="openCreateModal"
          class="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-sm rounded-xl shadow-lg shadow-emerald-500/10 flex items-center gap-2 transition shrink-0"
        >
          <span>➕</span> Створити задачу
        </button>
      </div>
    </header>

    <main class="max-w-7xl mx-auto px-6 py-8">
      
      <div class="mb-6 sm:hidden relative">
        <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-sm">🔍</span>
        <input 
          v-model="searchQuery"
          type="text" 
          placeholder="Пошук задач..."
          class="w-full bg-slate-900 border border-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl pl-10 pr-4 py-2 text-sm text-white placeholder-slate-500 outline-none transition"
        />
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 overflow-x-auto pb-4">
        
        <TaskColumn 
          title="To Do" 
          status="todo" 
          :tasks="filteredTodoTasks" 
          @editTask="openEditModal"
        />

        <TaskColumn 
          title="In Progress" 
          status="in-progress" 
          :tasks="filteredInProgressTasks" 
          @editTask="openEditModal"
        />

        <TaskColumn 
          title="Done" 
          status="done" 
          :tasks="filteredDoneTasks" 
          @editTask="openEditModal"
        />

      </div>
    </main>

    <TaskModal 
      :is-open="isModalOpen"
      :is-edit-mode="isEditMode"
      :task-to-edit="selectedTask"
      @close="isModalOpen = false"
      @submit="handleModalSubmit"
    />

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useTaskStore } from './stores/taskStore'
import TaskColumn from './components/TaskColumn.vue'
import TaskModal from './components/TaskModal.vue'

const store = useTaskStore()

// Стан для тексту пошуку
const searchQuery = ref('')

// Стан модального вікна
const isModalOpen = ref(false)
const isEditMode = ref(false)
const selectedTask = ref(null)

// 1. Спочатку фільтруємо ВСІ задачі у сторі за введеним текстом пошуку
const searchedTasks = computed(() => {
  if (!searchQuery.value.trim()) return store.tasks
  return store.tasks.filter(task => 
    task.title.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

// 2. А тепер розподіляємо вже відфільтровані пошуком задачі за стовпчиками!
const filteredTodoTasks = computed(() => searchedTasks.value.filter(t => t.status === 'todo'))
const filteredInProgressTasks = computed(() => searchedTasks.value.filter(t => t.status === 'in-progress'))
const filteredDoneTasks = computed(() => searchedTasks.value.filter(t => t.status === 'done'))

const openCreateModal = () => {
  isEditMode.value = false
  selectedTask.value = null
  isModalOpen.value = true
}

const openEditModal = (task) => {
  isEditMode.value = true
  selectedTask.value = task
  isModalOpen.value = true
}

const handleModalSubmit = (formData) => {
  if (isEditMode.value && selectedTask.value) {
    store.updateTask(selectedTask.value.id, formData)
  } else {
    store.addTask(formData.title, formData.description, formData.priority)
  }
  isModalOpen.value = false
}
</script>