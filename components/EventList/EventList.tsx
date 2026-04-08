'use client';

import { useState } from 'react';
import { Event } from '@/types';
import { Filters } from '@/components/Filters/Filters';
import { EventCard } from '@/components/EventCard/EventCard';
import { EventForm } from '@/components/EventForm/EventForm';
import { useFilteredEvents } from '@/hooks/useFilteredEvents';

interface EventListProps {
  favoritesOnly?: boolean;
}

export const EventList = ({
  favoritesOnly = false,
}: EventListProps) => {
  const events = useFilteredEvents(favoritesOnly);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);

  const pageTitle = favoritesOnly ? 'Избранное' : 'Мероприятия';
  const emptyMessage = favoritesOnly
    ? 'Нет избранных мероприятий'
    : 'Нет мероприятий. Добавьте первое!';

  const openCreateForm = () => {
    setEditingEvent(null);
    setIsFormOpen(true);
  };

  const openEditForm = (event: Event) => {
    setEditingEvent(event);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setEditingEvent(null);
    setIsFormOpen(false);
  };

  return (
    <section>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">{pageTitle}</h1>
          <button
            type="button"
            onClick={openCreateForm}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700"
          >
            + Добавить
          </button>
      </div>

      <Filters />

      {events.length === 0 ? (
        <div className="py-20 text-center text-gray-400">
          <p className="mb-3 text-4xl">📭</p>
          <p className="text-sm">{emptyMessage}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onEdit={openEditForm}
            />
          ))}
        </div>
      )}

      {isFormOpen && (
        <EventForm
          eventToEdit={editingEvent}
          onClose={closeForm}
        />
      )}
    </section>
  );
};