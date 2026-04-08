"use client";

import { useState } from "react";
import { format } from "date-fns";
import { ru } from "date-fns/locale";
import { Event } from "@/types/index";
import { useEventStore } from "@/store/index";
import { ConfirmModal } from "@/components/ConfirmModal/ConfirmModal";

interface EventCardProps {
  event: Event;
  onEdit: (event: Event) => void;
}

const categoryStyles: Record<string, string> = {
  Conference: "bg-blue-100 text-blue-700",
  Webinar: "bg-purple-100 text-purple-700",
  Meeting: "bg-green-100 text-green-700",
};

const statusStyles: Record<string, string> = {
  Planned: "bg-yellow-100 text-yellow-700",
  Completed: "bg-gray-100 text-gray-600",
};

const categoryLabels: Record<string, string> = {
  Conference: "Конференция",
  Webinar: "Вебинар",
  Meeting: "Встреча",
};

const statusLabels: Record<string, string> = {
  Planned: "Запланировано",
  Completed: "Завершено",
};

export const EventCard = ({ event, onEdit }: EventCardProps) => {
  const { deleteEvent, toggleFavorite } = useEventStore();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleConfirmDelete = () => {
    deleteEvent(event.id);
    setIsModalOpen(false);
  };

  return (
    <>
      <div className="bg-white rounded-2xl border border-gray-200 p-5 flex flex-col gap-3 hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between gap-2">
          <div className="flex gap-2 flex-wrap">
            <span
              className={`text-xs font-medium px-2 py-1 rounded-full ${categoryStyles[event.category]}`}
            >
              {categoryLabels[event.category]}
            </span>
            <span
              className={`text-xs font-medium px-2 py-1 rounded-full ${statusStyles[event.status]}`}
            >
              {statusLabels[event.status]}
            </span>
          </div>

          <button
            onClick={() => toggleFavorite(event.id)}
            className="transition-transform duration-200 hover:scale-110"
          >
            <svg
              viewBox="0 0 24 24"
              fill={event.isFavorite ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="2"
              className={`h-5 w-5 transition-colors ${
                event.isFavorite ? "text-yellow-400" : "text-gray-400"
              }`}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.889a1 1 0 00-.364 1.118l1.519 4.674c.3.921-.755 1.688-1.54 1.118l-3.976-2.889a1 1 0 00-1.176 0l-3.976 2.889c-.784.57-1.838-.197-1.539-1.118l1.518-4.674a1 1 0 00-.363-1.118L2.078 10.1c-.783-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.518-4.674z"
              />
            </svg>
          </button>
        </div>

        <h3 className="text-base font-semibold text-gray-800 leading-snug">
          {event.title}
        </h3>

        {event.description && (
          <p className="text-sm text-gray-500 leading-relaxed line-clamp-2">
            {event.description}
          </p>
        )}

        <div className="flex items-center gap-1 text-sm text-gray-400">
          <span>🗓</span>
          <span>
            {format(new Date(event.date), "d MMMM yyyy, HH:mm", { locale: ru })}
          </span>
        </div>

        <div className="flex gap-2 pt-1 border-t border-gray-100">
          <button
            onClick={() => onEdit(event)}
            className="flex-1 py-2 rounded-lg text-sm text-indigo-600 border border-indigo-200 hover:bg-indigo-50 transition-colors"
          >
            Редактировать
          </button>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex-1 py-2 rounded-lg text-sm text-red-500 border border-red-200 hover:bg-red-50 transition-colors"
          >
            Удалить
          </button>
        </div>
      </div>

      <ConfirmModal
        isOpen={isModalOpen}
        title="Удалить мероприятие?"
        message={`"${event.title}" будет удалено безвозвратно.`}
        onConfirm={handleConfirmDelete}
        onCancel={() => setIsModalOpen(false)}
      />
    </>
  );
};
