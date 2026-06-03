export const MOCK_USERS = [
   { id: 'unassigned', name: 'Не призначено', avatar: '👥' },
   { id: 'u1', name: 'Поліна (Front)', avatar: '👩‍💻' },
   { id: 'u2', name: 'Олександр (Tech Lead)', avatar: '👨‍💻' },
   { id: 'u3', name: 'Дмитро (Dev)', avatar: '🦊' },
   { id: 'u4', name: 'Анна (QA)', avatar: '👩‍🎨' }
]

export const INITIAL_TASKS = [
   {
      id: '1',
      title: 'Створити скелет проєкту',
      description: 'Розгорнути Vite + Vue 3 + Tailwind v4',
      status: 'done',
      priority: 'high',
      authorId: 'u2',
      assigneeId: 'u1',
      createdAt: new Date().toLocaleDateString()
   },
   {
      id: '2',
      title: 'Налаштувати Pinia та Drag-n-Drop',
      description: 'Описати логіку стору, інтегрувати localStorage та сортування',
      status: 'in-progress',
      priority: 'high',
      authorId: 'u1',
      assigneeId: 'unassigned',
      createdAt: new Date().toLocaleDateString()
   }
]