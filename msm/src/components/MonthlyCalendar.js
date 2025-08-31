'use client';

import { useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css'; // react-calendar 기본 스타일
import EventModal from './EventModal';
import useCalendarStore from '../store/useCalendarStore';

const MonthlyCalendar = () => {
  const [date, setDate] = useState(new Date());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [editingEvent, setEditingEvent] = useState(null);

  const { events, addEvent, updateEvent, deleteEvent } = useCalendarStore();

  const handleDateClick = (value) => {
    setSelectedDate(value);
    setEditingEvent(null); // 새 일정 추가 시 기존 이벤트 정보 초기화
    setIsModalOpen(true);
  };

  const handleEventClick = (event) => {
    setSelectedDate(new Date(event.date)); // 이벤트 날짜로 설정
    setEditingEvent(event); // 클릭된 이벤트로 모달 채우기
    setIsModalOpen(true);
  };

  const handleSaveEvent = (eventData) => {
    if (editingEvent) {
      updateEvent(eventData);
    } else {
      addEvent({ ...eventData, date: selectedDate.toISOString() });
    }
    setIsModalOpen(false);
  };

  const handleDeleteEvent = () => {
    deleteEvent(editingEvent.id);
    setIsModalOpen(false);
    setEditingEvent(null); // 삭제 후 편집 이벤트 초기화
  };

  const tileContent = ({ date, view }) => {
    if (view === 'month') {
      const dayEvents = events.filter(
        (event) =>
          new Date(event.date).toDateString() === date.toDateString()
      );
      return (
        <div className="flex flex-col items-center">
          {dayEvents.map((event) => (
            <button
              key={event.id}
              className="bg-indigo-500 text-white text-xs rounded-full px-2 py-0.5 mt-0.5 w-full truncate flex items-center justify-center"
              onClick={(e) => {
                e.stopPropagation(); // 캘린더 날짜 클릭 이벤트 전파 방지
                handleEventClick(event);
              }}
            >
              {event.isRepeating && <span className="mr-1">🔁</span>} {event.title}
            </button>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="monthly-calendar-container p-4 bg-white rounded-lg shadow-md">
      <Calendar
        onChange={setDate}
        value={date}
        onClickDay={handleDateClick}
        tileContent={tileContent}
        className="react-calendar p-4 border rounded-lg shadow-md bg-white w-full max-w-full h-[600px]"
      />
      <EventModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveEvent}
        event={editingEvent}
        onDelete={editingEvent ? handleDeleteEvent : null} // 수정 모드일 때만 삭제 함수 전달
      />
    </div>
  );
};

export default MonthlyCalendar;
