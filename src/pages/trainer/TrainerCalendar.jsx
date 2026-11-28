
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  Clock,
  Plus,
  Trash2,
  Users,
  CheckCircle2,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";
import { trainerService } from "../../services/trainerService";

export default function TrainerCalendar() {
  const { user } = useAuth();
  const { language, isRtl, formatNumber } = useLanguage();
  const trainerId = user?.id || "trainer-1";

  const [availability, setAvailability] = useState(() =>
    trainerService.getAvailability(trainerId)
  );
  const [bookings, setBookings] = useState(() =>
    trainerService.getAllBookings(trainerId, language)
  );
  const [date, setDate] = useState("");
  const [start, setStart] = useState("09:00");
  const [end, setEnd] = useState("10:00");
  const [message, setMessage] = useState("");

  const todayStr = useMemo(() => new Date().toISOString().slice(0, 10), []);

  const refresh = useCallback(() => {
    setAvailability(trainerService.getAvailability(trainerId));
    setBookings(trainerService.getAllBookings(trainerId, language));
  }, [trainerId, language]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  function addSlot(event) {
    event.preventDefault();
    setMessage("");

    if (!date || start >= end) {
      setMessage(
        isRtl
          ? "تاریخ و بازه زمانی معتبر وارد کنید."
          : "Please enter a valid date and time range."
      );
      return;
    }

    if (date < new Date().toISOString().slice(0, 10)) {
      setMessage(
        isRtl
          ? "امکان ثبت زمان آزاد در تاریخ گذشته وجود ندارد."
          : "Cannot add availability for a past date."
      );
      return;
    }

    const result = trainerService.addAvailability(
      trainerId,
      {
        date,
        start,
        end,
      },
      language
    );

    if (!result.success) {
      setMessage(result.message);
      return;
    }

    setMessage(
      isRtl
        ? "بازه زمانی با موفقیت اضافه شد."
        : "Available time slot added successfully."
    );
    refresh();
  }

  function removeSlot(slotId) {
    const result = trainerService.removeAvailability(
      trainerId,
      slotId,
      language
    );

    setMessage(
      result.success
        ? isRtl
          ? "بازه زمانی حذف شد."
          : "Time slot removed."
        : result.message
    );

    refresh();
  }

  return (
    <section className="trainer-page">
      <div className="trainer-page-heading">
        <div>
          <span>TRAINER CALENDAR</span>
          <h1>{isRtl ? "تقویم و زمان‌بندی" : "Schedule & Calendar"}</h1>
          <p>
            {isRtl
              ? "مدیریت زمان‌های آزاد و مشاهده رزروهای اعضا"
              : "Manage your open availability slots and review member bookings"}
          </p>
        </div>

        <div className="trainer-heading-icon">
          <CalendarDays />
        </div>
      </div>

      <div className="trainer-summary-grid">
        <div className="trainer-summary-card">
          <Clock />
          <span>{isRtl ? "بازه‌های آزاد" : "Available Slots"}</span>
          <strong>{formatNumber(availability.length)}</strong>
        </div>

        <div className="trainer-summary-card">
          <CalendarDays />
          <span>{isRtl ? "کل رزروهای اعضا" : "Total Member Bookings"}</span>
          <strong>{formatNumber(bookings.length)}</strong>
        </div>

        <div className="trainer-summary-card">
          <Users />
          <span>{isRtl ? "رزروهای تأییدشده" : "Confirmed Bookings"}</span>
          <strong>
            {formatNumber(
              bookings.filter((item) => item.status === "confirmed").length
            )}
          </strong>
        </div>
      </div>

      <article className="trainer-panel-card">
        <div className="trainer-panel-heading">
          <Plus />
          <h2>{isRtl ? "افزودن زمان آزاد" : "Add Available Time Slot"}</h2>
        </div>

        <form className="trainer-availability-form" onSubmit={addSlot}>
          <label>
            {isRtl ? "تاریخ" : "Date"}
            <input
              type="date"
              value={date}
              min={todayStr}
              onChange={(event) => setDate(event.target.value)}
              required
            />
          </label>

          <label>
            {isRtl ? "ساعت شروع" : "Start Time"}
            <input
              type="time"
              value={start}
              onChange={(event) => setStart(event.target.value)}
              required
            />
          </label>

          <label>
            {isRtl ? "ساعت پایان" : "End Time"}
            <input
              type="time"
              value={end}
              onChange={(event) => setEnd(event.target.value)}
              required
            />
          </label>

          <button className="trainer-primary-button" type="submit">
            <Plus size={16} />
            {isRtl ? "ثبت زمان آزاد" : "Save Slot"}
          </button>
        </form>

        {message && <div className="trainer-editor-message">{message}</div>}
      </article>

      <article className="trainer-panel-card">
        <div className="trainer-panel-heading">
          <Clock />
          <h2>{isRtl ? "زمان‌های آزاد من" : "My Available Slots"}</h2>
        </div>

        {availability.length === 0 ? (
          <p>
            {isRtl
              ? "هنوز زمان آزادی ثبت نکرده‌اید."
              : "You have not added any available time slots yet."}
          </p>
        ) : (
          <div className="trainer-simple-list">
            {availability
              .slice()
              .sort((a, b) =>
                `${a.date}${a.start}`.localeCompare(`${b.date}${b.start}`)
              )
              .map((slot) => (
                <div className="trainer-simple-row" key={slot.id}>
                  <div>
                    <strong>{slot.date}</strong>
                    <span>
                      {slot.start} {isRtl ? "تا" : "to"} {slot.end}
                    </span>
                  </div>

                  <button
                    type="button"
                    className="trainer-icon-danger"
                    onClick={() => removeSlot(slot.id)}
                    title={isRtl ? "حذف بازه آزاد" : "Remove time slot"}
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              ))}
          </div>
        )}
      </article>

      <article className="trainer-panel-card">
        <div className="trainer-panel-heading">
          <CalendarDays />
          <h2>{isRtl ? "رزروهای اعضا" : "Member Bookings"}</h2>
        </div>

        {bookings.length === 0 ? (
          <p>
            {isRtl
              ? "رزروی برای اعضای شما ثبت نشده است."
              : "No bookings registered for your assigned members."}
          </p>
        ) : (
          <div className="trainer-simple-list">
            {bookings.map((booking) => (
              <div className="trainer-simple-row" key={booking.id}>
                <div>
                  <strong>{booking.title}</strong>
                  <span>
                    {isRtl ? "عضو: " : "Member: "}
                    {booking.memberName} {isRtl ? "ـ" : "—"} {booking.date}{" "}
                    {isRtl ? "ـ" : "—"} {booking.time}
                  </span>
                </div>

                <span className="trainer-mini-status">
                  {booking.status === "confirmed" ? (
                    <>
                      <CheckCircle2 size={14} />
                      {isRtl ? "تأیید شده" : "Confirmed"}
                    </>
                  ) : isRtl ? (
                    "لغو شده"
                  ) : (
                    "Cancelled"
                  )}
                </span>
              </div>
            ))}
          </div>
        )}
      </article>
    </section>
  );
}
