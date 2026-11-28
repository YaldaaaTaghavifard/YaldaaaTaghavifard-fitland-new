
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Users,
  UserRound,
  ChevronLeft,
  ChevronRight,
  Activity,
  CalendarDays,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";
import { trainerService } from "../../services/trainerService";

export default function TrainerMembers() {
  const { user } = useAuth();
  const { language, isRtl, formatNumber } = useLanguage();
  const trainerId = user?.id || "trainer-1";

  const [members, setMembers] = useState(() =>
    trainerService.getAssignedMembers(trainerId, language)
  );
  const [search, setSearch] = useState("");

  useEffect(() => {
    setMembers(trainerService.getAssignedMembers(trainerId, language));
  }, [trainerId, language]);

  const filteredMembers = useMemo(() => {
    const value = search.trim().toLowerCase();

    if (!value) return members;

    return members.filter(
      (member) =>
        member.name.toLowerCase().includes(value) ||
        member.email.toLowerCase().includes(value) ||
        member.phone?.includes(value)
    );
  }, [members, search]);

  const ChevronIcon = isRtl ? ChevronLeft : ChevronRight;

  return (
    <section className="trainer-page">
      <div className="trainer-page-heading">
        <div>
          <span>TRAINER MANAGEMENT</span>
          <h1>{isRtl ? "اعضای من" : "My Members"}</h1>
          <p>
            {isRtl
              ? "اعضای اختصاص‌یافته به شما و وضعیت فعالیت آن‌ها"
              : "Members assigned to you and their latest activity status"}
          </p>
        </div>

        <div className="trainer-heading-icon">
          <Users />
        </div>
      </div>

      <div className="trainer-summary-grid">
        <div className="trainer-summary-card">
          <Users />
          <span>{isRtl ? "کل اعضا" : "Total Members"}</span>
          <strong>{formatNumber(members.length)}</strong>
        </div>

        <div className="trainer-summary-card">
          <Activity />
          <span>{isRtl ? "دارای برنامه تمرینی" : "With Training Plan"}</span>
          <strong>
            {formatNumber(members.filter((item) => item.trainingPlan).length)}
          </strong>
        </div>

        <div className="trainer-summary-card">
          <CalendarDays />
          <span>{isRtl ? "دارای رزرو ثبت‌شده" : "With Active Bookings"}</span>
          <strong>
            {formatNumber(
              members.filter((item) =>
                item.bookings.some((booking) => booking.status === "confirmed")
              ).length
            )}
          </strong>
        </div>
      </div>

      <div className="trainer-toolbar">
        <div>
          <h2>{isRtl ? "فهرست اعضا" : "Members Directory"}</h2>
          <p>
            {isRtl
              ? "برای مشاهده جزئیات، عضو موردنظر را انتخاب کنید."
              : "Select a member to view their profile, plans, and follow-ups."}
          </p>
        </div>

        <div className="trainer-search">
          <Search size={18} />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={
              isRtl
                ? "جست‌وجو با نام، ایمیل یا شماره..."
                : "Search by name, email, or phone..."
            }
          />
        </div>
      </div>

      {filteredMembers.length === 0 ? (
        <div className="trainer-empty">
          <Users size={34} />
          <h3>{isRtl ? "عضوی پیدا نشد" : "No Members Found"}</h3>
          <p>
            {isRtl
              ? "عبارت جست‌وجو را تغییر دهید یا اعضای اختصاص‌یافته را بررسی کنید."
              : "Try adjusting your search query or check your assigned members."}
          </p>
        </div>
      ) : (
        <div className="trainer-member-grid">
          {filteredMembers.map((member) => (
            <article className="trainer-member-card" key={member.id}>
              <div className="trainer-member-top">
                <div className="trainer-member-avatar">
                  <UserRound />
                </div>

                <span className="trainer-member-role">
                  {isRtl ? "عضو فیت‌لند" : "FitLand Member"}
                </span>
              </div>

              <h3>{member.name}</h3>
              <p>{member.email}</p>
              <p>
                {member.phone || (isRtl ? "شماره ثبت نشده" : "No phone registered")}
              </p>

              <div className="trainer-member-stats">
                <div>
                  <strong>{formatNumber(member.completedExercises.length)}</strong>
                  <span>{isRtl ? "حرکت تکمیل‌شده" : "Completed Exercises"}</span>
                </div>

                <div>
                  <strong>
                    {formatNumber(
                      member.bookings.filter(
                        (item) => item.status === "confirmed"
                      ).length
                    )}
                  </strong>
                  <span>{isRtl ? "رزرو فعال" : "Active Bookings"}</span>
                </div>
              </div>

              <Link
                className="trainer-member-link"
                to={`/trainer/members/${member.id}`}
              >
                {isRtl ? "مشاهده پرونده عضو" : "View Member Profile"}
                <ChevronIcon size={17} />
              </Link>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
