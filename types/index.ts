export type Category = 'Conference' | 'Webinar' | 'Meeting';
export type Status = 'Planned' | 'Completed';

export interface Event {
  id: number;
  title: string;
  description?: string;
  date: string;
  category: Category;
  status: Status;
  isFavorite: boolean;
}

export type CreateEventDto = Omit<Event, 'id' | 'isFavorite'>;

export interface EventFilters {
  category: Category | 'All';
  status: Status | 'All';
  search: string;
  sortBy: 'date-asc' | 'date-desc' | 'title-asc' | 'title-desc';
}