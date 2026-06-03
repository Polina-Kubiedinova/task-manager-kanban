import { ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { MOCK_USERS, INITIAL_TASKS } from './mockData'

export const useTaskStore = defineStore('taskStore', () => {

   const users = ref(MOCK_USERS)
   const tasks = ref(JSON.parse(localStorage.getItem('kanban-tasks')) || INITIAL_TASKS)

  // --- ACTIONS (Функції зміни даних) ---
  // 1. Додавання нової задачі
   const addTask = (title, description, priority = 'medium', authorId = 'u2') => {
      const newTask = {
      id: Date.now().toString(), title, description,
      status: 'todo', priority,
      authorId,
      assigneeId: 'unassigned',
      createdAt: new Date().toLocaleDateString()
      }
      tasks.value.push(newTask)
   }

  // 2. Видалення задачі за ID
   const deleteTask = (id) => {
      tasks.value = tasks.value.filter(task => task.id !== id)
   }   

   const updateTask = (id, updatedData) => {
      const task = tasks.value.find(t => t.id === id)
      if (task) {
      Object.assign(task, updatedData)
      }
   }

  // 3. Редагування тексту та пріоритету задачі
   /*const updateTask = (id, updatedData) => {
      const task = tasks.value.find(t => t.id === id)
      if (task) {
      task.title = updatedData.title
      task.description = updatedData.description
      task.priority = updatedData.priority
      task.status = updatedData.status
      }
   }

  // 4. Зміна статусу (потрібно для drag-and-drop та перенесення)
   const updateTaskStatus = (id, newStatus) => {
      const task = tasks.value.find(t => t.id === id)
      if (task) {
      task.status = newStatus
      }
   }*/

   const updateColumnTasks = (status, newTasksForColumn) => {
      const otherTasks = tasks.value.filter(t => t.status !== status)
      const updatedColumnTasks = newTasksForColumn.map(t => ({ ...t, status }))
      tasks.value = [...otherTasks, ...updatedColumnTasks]
   }

   const getUserById = (id) => users.value.find(u => u.id === id) || { name: 'Невідомо', avatar: '👤' }
  // --- LOCAL STORAGE (Автозбереження) ---
  // Стежимо за масивом tasks: як тільки щось змінюється, одразу перезаписуємо в localStorage
   watch(
      tasks,
      (newTasks) => {
      localStorage.setItem('kanban-tasks', JSON.stringify(newTasks))
      },
      { deep: true }
   )

  // Повертаємо все назовні, щоб компоненти мали доступ
   return {
      users,
      tasks,
      addTask,
      deleteTask,
      updateTask,
      updateColumnTasks,
      getUserById
   }   
})