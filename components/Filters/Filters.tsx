'use client';

import { useEventStore } from '@/store/index';

export const Filters = () => {
  const { filters, setFilters, resetFilters } = useEventStore();

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-4 mb-6">
      <div className="flex flex-wrap gap-3 items-end">
        <div className="flex flex-col gap-1 flex-1 min-w-[180px]">
          <input
            type="text"
            placeholder="Название или описание..."
            value={filters.search}
            onChange={(e) => setFilters({ search: e.target.value })}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-400 transition-colors"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs text-gray-500 font-medium">Категория</label>
          <select
            value={filters.category}
            onChange={(e) =>
              setFilters({ category: e.target.value as typeof filters.category })
            }
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-400 transition-colors bg-white"
          >
            <option value="All">Все</option>
            <option value="Conference">Конференция</option>
            <option value="Webinar">Вебинар</option>
            <option value="Meeting">Встреча</option>
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs text-gray-500 font-medium">Статус</label>
          <select
            value={filters.status}
            onChange={(e) =>
              setFilters({ status: e.target.value as typeof filters.status })
            }
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-400 transition-colors bg-white"
          >
            <option value="All">Все</option>
            <option value="Planned">Запланировано</option>
            <option value="Completed">Завершено</option>
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs text-gray-500 font-medium">Сортировка</label>
          <select
            value={filters.sortBy}
            onChange={(e) =>
              setFilters({ sortBy: e.target.value as typeof filters.sortBy })
            }
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-400 transition-colors bg-white"
          >
            <option value="date-asc">Дата ↑</option>
            <option value="date-desc">Дата ↓</option>
            <option value="title-asc">Название А-Я</option>
            <option value="title-desc">Название Я-А</option>
          </select>
        </div>

        <button
          onClick={resetFilters}
          className="px-4 py-2 rounded-lg text-sm text-gray-600 border border-gray-200 hover:bg-gray-50 transition-colors whitespace-nowrap"
        >
          Сбросить
        </button>

      </div>
    </div>
  );
};