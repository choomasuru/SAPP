import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

const useCalendarStore = create(
  persist(
    (set, get) => ({
      events: [],
      todos: [],
      addEvent: (event) => set((state) => ({ events: [...state.events, { ...event, id: Date.now() }] })),
      updateEvent: (updatedEvent) =>
        set((state) => ({
          events: state.events.map((event) =>
            event.id === updatedEvent.id ? updatedEvent : event
          ),
        })),
      deleteEvent: (id) =>
        set((state) => ({ events: state.events.filter((event) => event.id !== id) })),
      addTodo: (todo) => set((state) => ({ todos: [...state.todos, { ...todo, id: Date.now(), completed: false }] })),
      toggleTodo: (id) =>
        set((state) => ({
          todos: state.todos.map((todo) =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
          ),
        })),
      deleteTodo: (id) =>
        set((state) => ({ todos: state.todos.filter((todo) => todo.id !== id) })),
    }),
    {
      name: 'calendar-storage', // local storage key
      storage: createJSONStorage(() => localStorage),
    }
  )
);

export default useCalendarStore;

