'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Event, CreateEventDto, EventFilters } from '@/types/index';
import { mockEvents } from '@/mockData';

interface EventStore {
  events: Event[];
  filters: EventFilters;

  addEvent: (data: CreateEventDto) => void;
  updateEvent: (id: number, data: CreateEventDto) => void;
  deleteEvent: (id: number) => void;
  toggleFavorite: (id: number) => void;

  setFilters: (filters: Partial<EventFilters>) => void;
  resetFilters: () => void;
}

const defaultFilters: EventFilters = {
  category: 'All',
  status: 'All',
  search: '',
  sortBy: 'date-asc',
};

export const useEventStore = create<EventStore>()(
  persist(
    (set) => ({
      events: mockEvents,
      filters: defaultFilters,

      addEvent: (data) =>
        set((state) => ({
          events: [
            ...state.events,
            {
              ...data,
              id: Date.now(),
              isFavorite: false,
            },
          ],
        })),

      updateEvent: (id, data) =>
        set((state) => ({
          events: state.events.map((event) =>
            event.id === id ? { ...event, ...data } : event
          ),
        })),

      deleteEvent: (id) =>
        set((state) => ({
          events: state.events.filter((event) => event.id !== id),
        })),

      toggleFavorite: (id) =>
        set((state) => ({
          events: state.events.map((event) =>
            event.id === id
              ? { ...event, isFavorite: !event.isFavorite }
              : event
          ),
        })),

      setFilters: (newFilters) =>
        set((state) => ({
          filters: { ...state.filters, ...newFilters },
        })),

      resetFilters: () => set({ filters: defaultFilters }),
    }),
    {
      name: 'eventStorage',
      partialize: (state) => ({
        events: state.events,
      }),
    }
  )
);