'use client';

import { useEffect } from 'react';
import useCalendarStore from '../store/useCalendarStore';
import moment from 'moment';

const NotificationHandler = () => {
  const { events } = useCalendarStore();

  useEffect(() => {
    // 알림 권한 요청
    if (!('Notification' in window)) {
      console.log("This browser does not support desktop notification");
    } else if (Notification.permission === 'default') {
      Notification.requestPermission();
    }

    const intervalId = setInterval(() => {
      const now = moment();
      events.forEach((event) => {
        if (event.reminder > 0) {
          const eventTime = moment(event.date).set({
            hour: parseInt(event.time.split(':')[0]),
            minute: parseInt(event.time.split(':')[1]),
          });
          const reminderTime = moment(eventTime).subtract(event.reminder, 'minutes');

          if (now.isSameOrAfter(reminderTime, 'minute') && now.isBefore(eventTime, 'minute')) {
            // 이미 알림을 보냈는지 확인 (간단한 중복 방지)
            if (!event.notified) {
              new Notification('일정 알림', {
                body: `${event.title} 일정이 ${event.reminder}분 전입니다.`, 
              });
              // 알림 보낸 후 상태 업데이트 (Zustand store에 notified 플래그 추가 필요)
              // 현재는 단순 구현을 위해 생략. 실제 앱에서는 store 업데이트 로직 필요.
              console.log(`알림: ${event.title} 일정이 ${event.reminder}분 전입니다.`);
              // event.notified = true; // 이 부분은 Zustand store의 updateEvent를 통해 처리해야 합니다.
            }
          }
        }
      });
    }, 60 * 1000); // 1분마다 체크

    return () => clearInterval(intervalId);
  }, [events]);

  return null; // 이 컴포넌트는 UI를 렌더링하지 않습니다.
};

export default NotificationHandler;
