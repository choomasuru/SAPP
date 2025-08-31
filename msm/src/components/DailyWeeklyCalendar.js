'use client';

import { useState, useMemo } from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import 'moment/locale/ko'; // 한국어 로케일 설정
import useCalendarStore from '../store/useCalendarStore';
import EventModal from './EventModal';

moment.locale('ko'); // moment 로케일 설정
const localizer = momentLocalizer(moment);

const DailyWeeklyCalendar = ({ view }) => {
  const { events, addEvent, updateEvent, deleteEvent } = useCalendarStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);

  const formattedEvents = useMemo(() => {
    return events.map(event => ({
      ...event,
      start: new Date(event.date),
      end: moment(new Date(event.date)).add(1, 'hour').toDate(), // 임시로 1시간 길이로 설정
    }));
  }, [events]);

  const handleSelectSlot = ({ start, end }) => {
    setSelectedSlot({ start, end });
    setSelectedEvent(null); // 새 일정 추가
    setIsModalOpen(true);
  };

  const handleSelectEvent = (event) => {
    setSelectedEvent(event);
    setSelectedSlot({ start: event.start, end: event.end });
    setIsModalOpen(true);
  };

  const handleSaveEvent = (eventData) => {
    if (selectedEvent) {
      updateEvent({ ...eventData, id: selectedEvent.id, date: selectedSlot.start.toISOString() });
    } else {
      addEvent({ ...eventData, date: selectedSlot.start.toISOString() });
    }
    setIsModalOpen(false);
  };

  const handleDeleteEvent = (id) => {
    deleteEvent(id);
    setIsModalOpen(false);
  };

  return (
    <div className="daily-weekly-calendar-container h-[700px] p-4 bg-white rounded-lg shadow-md">
      <Calendar
        localizer={localizer}
        events={formattedEvents}
        startAccessor="start"
        endAccessor="end"
        selectable
        onSelectSlot={handleSelectSlot}
        onSelectEvent={handleSelectEvent}
        defaultView={view}
        views={['day', 'week']}
        step={60}
        timeslots={1}
        eventPropGetter={(event, start, end, isSelected) => ({
          className: `bg-indigo-500 rounded-md text-white px-2 py-1 ${event.isRepeating ? 'border-2 border-dashed border-white' : ''}`,
        })}
      />
      <EventModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveEvent}
        event={selectedEvent}
        onDelete={selectedEvent ? () => handleDeleteEvent(selectedEvent.id) : null}
      />
    </div>
  );
};

export default DailyWeeklyCalendar;
