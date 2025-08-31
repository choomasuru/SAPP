'use client';

import { useState, useEffect } from 'react';

const EventModal = ({ isOpen, onClose, onSave, event = null, onDelete = null }) => {
  const [title, setTitle] = useState('');
  const [time, setTime] = useState('');
  const [isRepeating, setIsRepeating] = useState(false);
  const [reminder, setReminder] = useState(0);

  useEffect(() => {
    if (event) {
      setTitle(event.title || '');
      setTime(event.time || '');
      setIsRepeating(event.isRepeating || false);
      setReminder(event.reminder || 0);
    } else {
      setTitle('');
      setTime('');
      setIsRepeating(false);
      setReminder(0);
    }
  }, [event, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...event, title, time, isRepeating, reminder });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">{event ? '일정 수정' : '새 일정 추가'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="title" className="block text-gray-700 text-sm font-bold mb-2">제목</label>
            <input
              type="text"
              id="title"
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div className="mb-4">
            <label htmlFor="time" className="block text-gray-700 text-sm font-bold mb-2">시간</label>
            <input
              type="time"
              id="time"
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              required
            />
          </div>
          <div className="mb-4 flex items-center">
            <input
              type="checkbox"
              id="isRepeating"
              className="mr-2 leading-tight"
              checked={isRepeating}
              onChange={(e) => setIsRepeating(e.target.checked)}
            />
            <label htmlFor="isRepeating" className="text-gray-700 text-sm font-bold">반복 일정</label>
          </div>
          <div className="mb-4">
            <label htmlFor="reminder" className="block text-gray-700 text-sm font-bold mb-2">미리 알림 (분 전)</label>
            <input
              type="number"
              id="reminder"
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              value={reminder}
              onChange={(e) => setReminder(parseInt(e.target.value))}
              min="0"
            />
          </div>
          <div className="flex justify-end">
            {event && onDelete && (
              <button
                type="button"
                onClick={onDelete}
                className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded mr-2 focus:outline-none focus:shadow-outline"
              >
                삭제
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="bg-gray-300 hover:bg-gray-400 text-black font-bold py-2 px-4 rounded mr-2 focus:outline-none focus:shadow-outline"
            >
              취소
            </button>
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            >
              저장
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EventModal;
