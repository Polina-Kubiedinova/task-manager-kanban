import { ref, watch } from 'vue'
import { defineStore } from 'pinia'

export const useTaskStore = defineStore('taskStore', () => {
  // --- STATE (Дані) ---
  // Завантажуємо задачі з localStorage, якщо вони там є, або беремо дефолтні
   const tasks = ref(JSON.parse(localStorage.getItem('kanban-tasks')) || [
      {
      id: '1',
      title: 'Створити скелет проєкту',
      description: 'Розгорнути Vite + Vue 3 + Tailwind v4',
      status: 'done', // Можливі статуси: 'todo', 'in-progress', 'done'
      priority: 'high', // 'low', 'medium', 'high'
      createdAt: new Date().toLocaleDateString()
      },
      {
      id: '2',
      title: 'Налаштувати Pinia',
      description: 'Описати логіку стору та інтегрувати localStorage',
      status: 'in-progress',
      priority: 'high',
      createdAt: new Date().toLocaleDateString()
      },
      {
      id: '3',
      title: 'Розробити інтерфейс борди',
      description: 'Створити три колонки для завдань та форму додавання',
      status: 'todo',
      priority: 'medium',
      createdAt: new Date().toLocaleDateString()
      }
   ])

  // --- ACTIONS (Функції зміни даних) ---
   
  // 1. Додавання нової задачі
   const addTask = (title, description, priority = 'medium') => {
      const newTask = {
      id: Date.now().toString(), // Проста генерація унікального ID
      title,
      description,
      status: 'todo', // Нова задача завжди потрапляє в першу колонку
      priority,
      createdAt: new Date().toLocaleDateString()
      }
      tasks.value.push(newTask)
   }

  // 2. Видалення задачі за ID
   const deleteTask = (id) => {
      tasks.value = tasks.value.filter(task => task.id !== id)
   }   

  // 3. Редагування тексту та пріоритету задачі
   const updateTask = (id, updatedData) => {
      const task = tasks.value.find(t => t.id === id)
      if (task) {
      task.title = updatedData.title
      task.description = updatedData.description
      task.priority = updatedData.priority
      }
   }

  // 4. Зміна статусу (потрібно для drag-and-drop та перенесення)
   const updateTaskStatus = (id, newStatus) => {
      const task = tasks.value.find(t => t.id === id)
      if (task) {
      task.status = newStatus
      }
   }

  // --- LOCAL STORAGE (Автозбереження) ---
  // Стежимо за масивом tasks: як тільки щось змінюється, одразу перезаписуємо в localStorage
   watch(
      tasks,
      (newTasks) => {
      localStorage.setItem('kanban-tasks', JSON.stringify(newTasks))
      },
    { deep: true } // deep потрібен, щоб фіксувати зміни всередині об'єктів карток
   )

  // Повертаємо все назовні, щоб компоненти мали доступ
   return {
      tasks,
      addTask,
      deleteTask,
      updateTask,
      updateTaskStatus
   }   
})