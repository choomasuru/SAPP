import Tabs from "../components/Tabs";
import TodoList from "../components/TodoList";
import MonthlyCalendar from "../components/MonthlyCalendar";
import DailyWeeklyCalendar from "../components/DailyWeeklyCalendar";

export default function Home() {
  const tabs = [
    { id: 'day', name: '일별' },
    { id: 'week', name: '주별' },
    { id: 'month', name: '월별' },
    { id: 'todo', name: '할 일' },
  ];

  return (
    <div className="min-h-screen p-8 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">일정 관리</h1>
      <Tabs tabs={tabs}>
        <div id="day">
          <DailyWeeklyCalendar view="day" />
        </div>
        <div id="week">
          <DailyWeeklyCalendar view="week" />
        </div>
        <div id="month">
          <MonthlyCalendar />
        </div>
        <div id="todo">
          <TodoList />
        </div>
      </Tabs>
    </div>
  );
}
