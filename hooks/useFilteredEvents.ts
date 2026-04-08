import { useMemo } from 'react';
import { useEventStore } from '@/store';
import { Event } from '@/types';

export const useFilteredEvents = (favoritesOnly: boolean = false): Event[] => {
  const events = useEventStore((state) => state.events);
  const filters = useEventStore((state) => state.filters);

  return useMemo(() => {
    const searchValue = filters.search.trim().toLowerCase();

    const filtered = events.filter((event) => {
      const matchesFavorites = !favoritesOnly || event.isFavorite;
      const matchesCategory =
        filters.category === 'All' || event.category === filters.category;
      const matchesStatus =
        filters.status === 'All' || event.status === filters.status;
      const matchesSearch =
        !searchValue ||
        event.title.toLowerCase().includes(searchValue) ||
        event.description?.toLowerCase().includes(searchValue);

      return (
        matchesFavorites &&
        matchesCategory &&
        matchesStatus &&
        matchesSearch
      );
    });

    return [...filtered].sort((firstEvent, secondEvent) => {
      switch (filters.sortBy) {
        case 'date-asc':
          return (
            new Date(firstEvent.date).getTime() -
            new Date(secondEvent.date).getTime()
          );

        case 'date-desc':
          return (
            new Date(secondEvent.date).getTime() -
            new Date(firstEvent.date).getTime()
          );

        case 'title-asc':
          return firstEvent.title.localeCompare(secondEvent.title);

        case 'title-desc':
          return secondEvent.title.localeCompare(firstEvent.title);

        default:
          return 0;
      }
    });
  }, [events, filters, favoritesOnly]);
};