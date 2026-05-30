import { useState, useCallback, useEffect, useMemo } from "react";
import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import "moment/locale/zh-cn";
import { Plus } from "lucide-react";
import { useEvents } from "../../hooks/useEvents";
import EventModal from "./EventModal";

moment.locale("zh-cn");
const localizer = momentLocalizer(moment);

export default function CalendarView() {
  const { events, fetchEvents, createEvent, updateEvent, deleteEvent } = useEvents();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [date, setDate] = useState(new Date());
  const [view, setView] = useState("month");

  const loadEvents = useCallback(() => {
    let start, end;
    if (view === "month") {
      start = moment(date).startOf("month").startOf("week").toDate();
      end = moment(date).endOf("month").endOf("week").toDate();
    } else if (view === "week") {
      start = moment(date).startOf("week").toDate();
      end = moment(date).endOf("week").toDate();
    } else if (view === "day") {
      start = moment(date).startOf("day").toDate();
      end = moment(date).endOf("day").toDate();
    } else {
      start = moment(date).startOf("month").startOf("week").toDate();
      end = moment(date).endOf("month").endOf("week").toDate();
    }
    fetchEvents(start, end);
  }, [date, view, fetchEvents]);

  useEffect(() => {
    loadEvents();
  }, [loadEvents]);

  const calendarEvents = useMemo(
    () =>
      events.map((e) => ({
        id: e.id,
        title: e.title,
        start: new Date(e.start_time),
        end: new Date(e.end_time),
        allDay: e.is_all_day,
        resource: e,
      })),
    [events]
  );

  const handleSelectSlot = ({ start, end }) => {
    setSelectedEvent(null);
    setSelectedSlot({ start, end });
    setModalOpen(true);
  };

  const handleSelectEvent = (event) => {
    setSelectedSlot(null);
    setSelectedEvent(event.resource);
    setModalOpen(true);
  };

  const handleSave = async (data) => {
    if (selectedEvent) {
      await updateEvent(selectedEvent.id, data);
    } else {
      await createEvent(data);
    }
    setModalOpen(false);
    loadEvents();
  };

  const handleDelete = async () => {
    if (selectedEvent) {
      await deleteEvent(selectedEvent.id);
      setModalOpen(false);
      loadEvents();
    }
  };

  const handleNavigate = (newDate) => {
    setDate(newDate);
  };

  const handleView = (newView) => {
    setView(newView);
  };

  const eventStyleGetter = (event) => ({
    style: {
      backgroundColor: event.resource?.color || "#7eb8c9",
      borderRadius: "6px",
      border: "none",
      padding: "2px 6px",
      fontSize: "12px",
    },
  });

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg font-semibold text-slate-700">日程日历</h3>
        <button
          onClick={() => {
            setSelectedEvent(null);
            setSelectedSlot({ start: new Date(), end: new Date() });
            setModalOpen(true);
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-teal-500 hover:bg-teal-600 text-white text-sm font-medium rounded-lg transition-colors"
        >
          <Plus size={16} />
          新建日程
        </button>
      </div>

      <Calendar
        localizer={localizer}
        events={calendarEvents}
        startAccessor="start"
        endAccessor="end"
        style={{ height: 620 }}
        views={["month", "week", "day", "agenda"]}
        view={view}
        onView={handleView}
        date={date}
        onNavigate={handleNavigate}
        selectable
        onSelectSlot={handleSelectSlot}
        onSelectEvent={handleSelectEvent}
        eventPropGetter={eventStyleGetter}
        messages={{
          today: "今天",
          previous: "上一页",
          next: "下一页",
          month: "月",
          week: "周",
          day: "日",
          agenda: "列表",
          date: "日期",
          time: "时间",
          event: "日程",
          noEventsInRange: "这个时间段暂无日程",
          showMore: (total) => `+${total} 更多`,
        }}
      />

      {modalOpen && (
        <EventModal
          event={selectedEvent}
          slot={selectedSlot}
          onSave={handleSave}
          onDelete={handleDelete}
          onClose={() => setModalOpen(false)}
        />
      )}
    </div>
  );
}
