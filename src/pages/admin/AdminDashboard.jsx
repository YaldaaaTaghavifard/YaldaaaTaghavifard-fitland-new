import { useState, useMemo } from "react";
import {
  Users,
  UserRound,
  Wallet,
  CalendarDays,
  Package,
  TrendingUp,
  Search,
  CheckCircle2,
} from "lucide-react";
import { storageService } from "../../services/storageService";
import { useLanguage } from "../../context/LanguageContext";

function AdminDashboard({ section = "overview" }) {
  const { isRtl, formatNumber, formatCurrency } = useLanguage();
  const [searchTerm, setSearchTerm] = useState("");
  const users = useMemo(() => storageService.getUsers(), []);

  const filteredUsers = useMemo(() => {
    if (!searchTerm.trim()) return users;
    const term = searchTerm.toLowerCase();
    return users.filter(
      (u) =>
        u.name?.toLowerCase().includes(term) ||
        u.email?.toLowerCase().includes(term) ||
        u.phone?.includes(term)
    );
  }, [users, searchTerm]);

  const stats = [
    {
      title: isRtl ? "تعداد اعضا" : "Total Members",
      value: isRtl ? `${formatNumber(240)} نفر` : formatNumber(240),
      icon: Users,
    },
    {
      title: isRtl ? "تعداد مربیان" : "Certified Trainers",
      value: isRtl ? `${formatNumber(12)} نفر` : formatNumber(12),
      icon: UserRound,
    },
    {
      title: isRtl ? "درآمد نمایشی" : "Demo Revenue",
      value: isRtl ? "۸۵ میلیون" : "85M Toman",
      icon: Wallet,
    },
    {
      title: isRtl ? "رزروهای ماه" : "Monthly Bookings",
      value: isRtl ? `${formatNumber(186)} مورد` : formatNumber(186),
      icon: CalendarDays,
    },
    {
      title: isRtl ? "محصولات فروشگاه" : "Store Products",
      value: isRtl ? `${formatNumber(48)} محصول` : `${formatNumber(48)} items`,
      icon: Package,
    },
    {
      title: isRtl ? "رشد اعضا" : "Member Growth",
      value: isRtl ? "۱۲٪" : "+12%",
      icon: TrendingUp,
    },
  ];

  const plansOverview = [
    {
      name: isRtl ? "طرح ماهانه" : "Monthly Plan",
      price: formatCurrency(1200000),
      activeCount: 110,
      duration: isRtl ? "۳۰ روز" : "30 Days",
    },
    {
      name: isRtl ? "طرح سه‌ماهه (ویژه)" : "3-Month Pro Plan",
      price: formatCurrency(3200000),
      activeCount: 95,
      duration: isRtl ? "۹۰ روز" : "90 Days",
    },
    {
      name: isRtl ? "طرح سالانه VIP" : "Annual VIP Plan",
      price: formatCurrency(10800000),
      activeCount: 35,
      duration: isRtl ? "۳۶۵ روز" : "365 Days",
    },
  ];

  const mockProducts = [
    {
      id: 1,
      name: isRtl ? "دمبل قابل تنظیم" : "Adjustable Dumbbell Set",
      category: isRtl ? "تجهیزات" : "Equipment",
      price: formatCurrency(1850000),
      stock: 14,
    },
    {
      id: 2,
      name: isRtl ? "مت یوگا" : "Pro Non-Slip Yoga Mat",
      category: isRtl ? "لوازم ورزشی" : "Fitness Gear",
      price: formatCurrency(650000),
      stock: 28,
    },
    {
      id: 3,
      name: isRtl ? "قمقمه ورزشی" : "Sports Hydration Bottle",
      category: isRtl ? "لوازم جانبی" : "Accessories",
      price: formatCurrency(320000),
      stock: 45,
    },
    {
      id: 4,
      name: isRtl ? "کش تمرینی" : "Resistance Training Band",
      category: isRtl ? "تجهیزات" : "Equipment",
      price: formatCurrency(280000),
      stock: 60,
    },
    {
      id: 5,
      name: isRtl ? "طناب ورزشی" : "Speed Jump Rope",
      category: isRtl ? "لوازم جانبی" : "Accessories",
      price: formatCurrency(190000),
      stock: 32,
    },
    {
      id: 6,
      name: isRtl ? "دستکش بدنسازی" : "Pro Gym Lifting Gloves",
      category: isRtl ? "لوازم ورزشی" : "Fitness Gear",
      price: formatCurrency(490000),
      stock: 22,
    },
  ];

  const roleLabels = {
    member: isRtl ? "عضو" : "Member",
    trainer: isRtl ? "مربی" : "Trainer",
    admin: isRtl ? "مدیر" : "Admin",
  };

  if (section === "users") {
    return (
      <div>
        <div className="dashboard-welcome">
          <h2>{isRtl ? "مدیریت کاربران" : "User Management"}</h2>
          <p>
            {isRtl
              ? "مشاهده و مدیریت کاربران، مربیان و مدیران سیستم"
              : "View and manage all registered members, trainers, and administrators"}
          </p>
        </div>

        <div className="store-toolbar" style={{ marginBottom: "1.5rem" }}>
          <div className="search-box">
            <Search size={19} />
            <input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={
                isRtl
                  ? "جست‌وجوی نام، ایمیل یا موبایل..."
                  : "Search by name, email, or phone..."
              }
            />
          </div>
        </div>

        <div className="member-table-wrapper">
          <table className="member-table">
            <thead>
              <tr>
                <th>{isRtl ? "نام" : "Name"}</th>
                <th>{isRtl ? "نقش" : "Role"}</th>
                <th>{isRtl ? "ایمیل" : "Email"}</th>
                <th>{isRtl ? "شماره موبایل" : "Phone"}</th>
                <th>{isRtl ? "تاریخ عضویت" : "Joined Date"}</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((u) => (
                <tr key={u.id}>
                  <td>
                    <strong>{u.name}</strong>
                  </td>
                  <td>
                    <span
                      className={`member-status ${
                        u.role === "admin"
                          ? "status-danger"
                          : u.role === "trainer"
                          ? "status-warning"
                          : "status-success"
                      }`}
                    >
                      {roleLabels[u.role] || u.role}
                    </span>
                  </td>
                  <td>{u.email}</td>
                  <td>{u.phone || "—"}</td>
                  <td>{u.createdAt ? u.createdAt.slice(0, 10) : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (section === "memberships") {
    return (
      <div>
        <div className="dashboard-welcome">
          <h2>{isRtl ? "مدیریت اشتراک‌ها" : "Membership Management"}</h2>
          <p>
            {isRtl
              ? "بررسی وضعیت پلن‌های عضویت و کاربران فعال"
              : "Track subscription tiers, renewals, and active member counts"}
          </p>
        </div>

        <div className="dashboard-stats">
          <article className="stat-card">
            <div className="stat-icon">
              <Users size={23} />
            </div>
            <span>{isRtl ? "کل اشتراک‌های فعال" : "Total Active Plans"}</span>
            <strong>
              {isRtl ? `${formatNumber(240)} نفر` : formatNumber(240)}
            </strong>
          </article>
          <article className="stat-card">
            <div className="stat-icon">
              <CheckCircle2 size={23} />
            </div>
            <span>{isRtl ? "تمدید در ماه جاری" : "Monthly Renewals"}</span>
            <strong>
              {isRtl ? `${formatNumber(42)} مورد` : formatNumber(42)}
            </strong>
          </article>
          <article className="stat-card">
            <div className="stat-icon">
              <Wallet size={23} />
            </div>
            <span>{isRtl ? "درآمد اشتراک‌ها" : "Subscription Revenue"}</span>
            <strong>{isRtl ? "۶۴ میلیون تومان" : "64M Toman"}</strong>
          </article>
        </div>

        <div className="member-table-wrapper" style={{ marginTop: "1.5rem" }}>
          <table className="member-table">
            <thead>
              <tr>
                <th>{isRtl ? "نام طرح" : "Plan Name"}</th>
                <th>{isRtl ? "مدت اعتبار" : "Duration"}</th>
                <th>{isRtl ? "قیمت" : "Price"}</th>
                <th>{isRtl ? "تعداد اعضای فعال" : "Active Members"}</th>
              </tr>
            </thead>
            <tbody>
              {plansOverview.map((plan, idx) => (
                <tr key={idx}>
                  <td>
                    <strong>{plan.name}</strong>
                  </td>
                  <td>{plan.duration}</td>
                  <td>{plan.price}</td>
                  <td>
                    {isRtl
                      ? `${formatNumber(plan.activeCount)} نفر`
                      : `${formatNumber(plan.activeCount)} members`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (section === "products") {
    return (
      <div>
        <div className="dashboard-welcome">
          <h2>{isRtl ? "مدیریت محصولات فروشگاه" : "Store Inventory Management"}</h2>
          <p>
            {isRtl
              ? "موجودی و قیمت کالاهای ورزشی فروشگاه فیت‌لند"
              : "Monitor stock levels and pricing for FitLand store products"}
          </p>
        </div>

        <div className="member-table-wrapper">
          <table className="member-table">
            <thead>
              <tr>
                <th>{isRtl ? "شناسه" : "ID"}</th>
                <th>{isRtl ? "نام محصول" : "Product"}</th>
                <th>{isRtl ? "دسته‌بندی" : "Category"}</th>
                <th>{isRtl ? "قیمت" : "Price"}</th>
                <th>{isRtl ? "موجودی انبار" : "In Stock"}</th>
              </tr>
            </thead>
            <tbody>
              {mockProducts.map((p) => (
                <tr key={p.id}>
                  <td>#{formatNumber(p.id)}</td>
                  <td>
                    <strong>{p.name}</strong>
                  </td>
                  <td>{p.category}</td>
                  <td>{p.price}</td>
                  <td>
                    {isRtl
                      ? `${formatNumber(p.stock)} عدد`
                      : `${formatNumber(p.stock)} units`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  const adminTasks = isRtl
    ? [
        "مدیریت اعضا و مربیان",
        "مدیریت اشتراک‌ها و پرداخت‌ها",
        "بررسی گزارش کاربران بدون فعالیت ثبت‌شده",
        "مدیریت کلاس‌ها و رزروها",
        "بررسی فروش محصولات",
        "تهیه گزارش عملکرد ماهانه",
      ]
    : [
        "Manage gym members and certified coaches",
        "Oversee subscription plans and installment billing",
        "Review inactive user retention reports",
        "Manage group classes and seat capacities",
        "Monitor fitness equipment store sales",
        "Generate monthly executive KPI reports",
      ];

  return (
    <div>
      <div className="dashboard-welcome">
        <h2>{isRtl ? "مدیریت فیت‌لند" : "FitLand Admin Control"}</h2>
        <p>
          {isRtl
            ? "نمای کلی عملکرد سامانه را مشاهده کن."
            : "Executive overview of club operations, memberships, and store sales."}
        </p>
      </div>

      <div className="dashboard-stats">
        {stats.map((item, index) => {
          const Icon = item.icon;

          return (
            <article className="stat-card" key={index}>
              <div className="stat-icon">
                <Icon size={23} />
              </div>
              <span>{item.title}</span>
              <strong>{item.value}</strong>
            </article>
          );
        })}
      </div>

      <div className="dashboard-panel">
        <h3>{isRtl ? "وظایف مدیریتی" : "Administrative Responsibilities"}</h3>
        <ul className="activity-list">
          {adminTasks.map((task, idx) => (
            <li key={idx}>{task}</li>
          ))}
        </ul>
      </div>

      <p className="demo-notice">
        {isRtl
          ? "اعداد این داشبورد داده‌های نمونه هستند و آمار واقعی باشگاه نیستند."
          : "Metrics shown in this dashboard are demonstration figures and not live gym telemetry."}
      </p>
    </div>
  );
}

export default AdminDashboard;
