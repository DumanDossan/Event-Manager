"use client";

import { useState } from "react";
import { format } from "date-fns";
import { Event, CreateEventDto } from "@/types/index";
import { useEventStore } from "@/store/index";

interface EventFormProps {
  eventToEdit: Event | null;
  onClose: () => void;
}

interface FormErrors {
  title?: string;
  date?: string;
}

const emptyForm: CreateEventDto = {
  title: "",
  description: "",
  date: "",
  category: "Conference",
  status: "Planned",
};

export const EventForm = ({ eventToEdit, onClose }: EventFormProps) => {
  const { addEvent, updateEvent } = useEventStore();
  const isEditing = eventToEdit !== null;

  const [formData, setFormData] = useState<CreateEventDto>(() => {
    if (eventToEdit) {
      return {
        title: eventToEdit.title,
        description: eventToEdit.description ?? "",
        date: format(new Date(eventToEdit.date), "yyyy-MM-dd'T'HH:mm"),
        category: eventToEdit.category,
        status: eventToEdit.status,
      };
    }
    return emptyForm;
  });

  const [errors, setErrors] = useState<FormErrors>({});

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.title.trim()) {
      newErrors.title = "Название обязательно";
    }
    if (!formData.date) {
      newErrors.date = "Дата обязательна";
    } else if (new Date(formData.date) < new Date() && !isEditing) {
      newErrors.date = "Введите корректную дату";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    if (isEditing) {
      updateEvent(eventToEdit.id, formData);
    } else {
      addEvent(formData);
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 flex flex-col gap-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-800">
            {isEditing ? "Редактировать мероприятие" : "Новое мероприятие"}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-xl leading-none"
          >
            ✕
          </button>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">
            Название <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Введите название..."
            className={`border rounded-lg px-3 py-2 text-sm outline-none transition-colors ${
              errors.title
                ? "border-red-400 focus:border-red-400"
                : "border-gray-200 focus:border-indigo-400"
            }`}
          />
          {errors.title && (
            <span className="text-xs text-red-500">{errors.title}</span>
          )}
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Описание</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Введите описание (необязательно)..."
            rows={3}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-400 transition-colors resize-none"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">
            Дата и время <span className="text-red-500">*</span>
          </label>
          <input
            type="datetime-local"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className={`border rounded-lg px-3 py-2 text-sm outline-none transition-colors ${
              errors.date
                ? "border-red-400 focus:border-red-400"
                : "border-gray-200 focus:border-indigo-400"
            }`}
          />
          {errors.date && (
            <span className="text-xs text-red-500">{errors.date}</span>
          )}
        </div>

        <div className="flex gap-3">
          <div className="flex flex-col gap-1 flex-1">
            <label className="text-sm font-medium text-gray-700">
              Категория
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-400 transition-colors bg-white"
            >
              <option value="Conference">Конференция</option>
              <option value="Webinar">Вебинар</option>
              <option value="Meeting">Встреча</option>
            </select>
          </div>
          <div className="flex flex-col gap-1 flex-1">
            <label className="text-sm font-medium text-gray-700">Статус</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-400 transition-colors bg-white"
            >
              <option value="Planned">Запланировано</option>
              <option value="Completed">Завершено</option>
            </select>
          </div>
        </div>

        <div className="flex gap-3 pt-1">
          <button
            onClick={onClose}
            className="flex-1 py-2 rounded-lg text-sm text-gray-600 border border-gray-200 hover:bg-gray-50 transition-colors"
          >
            Отмена
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 py-2 rounded-lg text-sm text-white bg-indigo-600 hover:bg-indigo-700 transition-colors font-medium"
          >
            {isEditing ? "Сохранить" : "Добавить"}
          </button>
        </div>
      </div>
    </div>
  );
};
