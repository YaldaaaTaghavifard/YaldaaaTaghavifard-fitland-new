import { useState, useMemo, useEffect } from "react";
import {
  Users,
  UserRound,
  Wallet,
  CalendarDays,
  Package,
  ShoppingBag,
  Search,
  CheckCircle2,
  Plus,
} from "lucide-react";
import { dataService } from "../../services/dataService";
import { useLanguage } from "../../context/LanguageContext";
import AdminExerciseManager from "../../components/exercises/AdminExerciseManager";

function AdminDashboard({ section = "overview" }) {
  const { isRtl, language, formatNumber, formatCurrency } = useLanguage();
  const [searchTerm, setSearchTerm] = useState("");
  const [users, setUsers] = useState(() => dataService.getUsers());
  const [trainers, setTrainers] = useState(() => dataService.getTrainers());
  const [bookings, setBookings] = useState(() => dataService.getBookings());
  const [products, setProducts] = useState(() => dataService.getProducts());
  const [orders, setOrders] = useState(() => dataService.getOrders());
  const [invoices, setInvoices] = useState(() => dataService.getInvoices());
  const [feedback, setFeedback] = useState("");
  const plans = dataService.getPlans();

  useEffect(() => {
    const syncAll = () => {
      setUsers(dataService.getUsers());
      setTrainers(dataService.getTrainers());
      setBookings(dataService.getBookings());
      setProducts(dataService.getProducts());
      setOrders(dataService.getOrders());
      setInvoices(dataService.getInvoices());
    };
    window.addEventListener("fitland_data_change", syncAll);
    return () => window.removeEventListener("fitland_data_change", syncAll);
  }, []);

  const showNotice = (msg) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(""), 4000);
  };

  const handleOrderStatusChange = (orderId, nextStatus) => {
    const res = dataService.updateOrderStatus(orderId, nextStatus, language);
    if (res.success) {
      setOrders(dataService.getOrders());
      showNotice(
        isRtl
          ? `وضعیت سفارش ${orderId} با موفقیت به‌روزرسانی شد.`
          : `Order ${orderId} status updated successfully.`
      );
    }
  };

  const handleRestock = (productId, name) => {
    const res = dataService.updateProductStock(productId, 5);
    if (res.success) {
      setProducts(dataService.getProducts());
      showNotice(
        isRtl
          ? `موجودی «${name}» ۵ عدد افزایش یافت (موجودی جدید: ${formatNumber(res.product.stock)}).`
          : `Restocked "${name}" by +5 (new stock: ${res.product.stock}).`
      );
    }
  };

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

  const totalCollected = useMemo(
    () => invoices.reduce((sum, inv) => sum + Number(inv.paidTotal || 0), 0),
    [invoices]
  );

  const totalPendingDebt = useMemo(
    () => invoices.reduce((sum, inv) => sum + Number(inv.remainingDebt || 0), 0),
    [invoices]
  );

  const confirmedBookingsCount = useMemo(
    () => bookings.filter((b) => b.status === "confirmed").length,
    [bookings]
  );

  const memberCount = useMemo(
    () => users.filter((u) => u.role === "member").length,
    [users]
  );

  const membershipOrders = useMemo(
    () => orders.filter((o) => o.orderType === "membership"),
    [orders]
  );

  const stats = [
    {
      title: isRtl ? "اعضای ثبت‌شده در سامانه" : "Registered Members",
      value: isRtl ? `${formatNumber(memberCount)} نفر` : formatNumber(memberCount),
      icon: Users,
    },
    {
      title: isRtl ? "مربیان فعال" : "Active Trainers",
      value: isRtl ? `${formatNumber(trainers.length)} نفر` : formatNumber(trainers.length),
      icon: UserRound,
    },
    {
      title: isRtl ? "دریافتی ثبت‌شده (دمو)" : "Recorded Demo Revenue",
      value: formatCurrency(totalCollected),
      icon: Wallet,
    },
    {
      title: isRtl ? "رزروهای تأییدشده" : "Confirmed Bookings",
      value: isRtl ? `${formatNumber(confirmedBookingsCount)} مورد` : formatNumber(confirmedBookingsCount),
      icon: CalendarDays,
    },
    {
      title: isRtl ? "سفارش‌های ثبت‌شده" : "Total Orders",
      value: isRtl ? `${formatNumber(orders.length)} سفارش` : formatNumber(orders.length),
      icon: ShoppingBag,
    },
    {
      title: isRtl ? "کالاهای فروشگاه" : "Store Catalog",
      value: isRtl ? `${formatNumber(products.length)} محصول` : `${formatNumber(products.length)} items`,
      icon: Package,
    },
  ];

  const roleLabels = {
    member: isRtl ? "عضو" : "Member",
    trainer: isRtl ? "مربی" : "Trainer",
    admin: isRtl ? "مدیر" : "Admin",
  };

  const statusOptions = [
    { value: "pending", label: isRtl ? "در انتظار" : "Pending" },
    { value: "processing", label: isRtl ? "در حال پردازش" : "Processing" },
    { value: "completed", label: isRtl ? "تکمیل‌شده" : "Completed" },
    { value: "cancelled", label: isRtl ? "لغو شده" : "Cancelled" },
  ];

  if (section === "users") {
    return (
      <div>
        <div className="dashboard-welcome">
          <h2>{isRtl ? "مدیریت کاربران" : "User Management"}</h2>
          <p>
            {isRtl
              ? "مشاهده و جست‌وجوی کاربران واقعی ثبت‌شده در حافظه محلی سامانه"
              : "View and search all registered members, trainers, and administrators in LocalStorage"}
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

        {filteredUsers.length === 0 ? (
          <div className="workspace-empty">
            <p>{isRtl ? "کاربری با این عبارت یافت نشد." : "No matching users found."}</p>
          </div>
        ) : (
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
        )}
      </div>
    );
  }

  if (section === "memberships") {
    return (
      <div>
        <div className="dashboard-welcome">
          <h2>{isRtl ? "مدیریت اشتراک‌ها و اقساط" : "Memberships & Installments"}</h2>
          <p>
            {isRtl
              ? "آمار زنده پلن‌های عضویت و فاکتورهای ثبت‌شده در سامانه"
              : "Live overview of membership tiers, recorded orders, and installment balances"}
          </p>
        </div>

        <div className="dashboard-stats">
          <article className="stat-card">
            <div className="stat-icon">
              <Users size={23} />
            </div>
            <span>{isRtl ? "سفارش‌های عضویت ثبت‌شده" : "Membership Orders"}</span>
            <strong>
              {isRtl ? `${formatNumber(membershipOrders.length)} مورد` : formatNumber(membershipOrders.length)}
            </strong>
          </article>
          <article className="stat-card">
            <div className="stat-icon">
              <CheckCircle2 size={23} />
            </div>
            <span>{isRtl ? "مجموع دریافتی دمو" : "Total Collected (Demo)"}</span>
            <strong>{formatCurrency(totalCollected)}</strong>
          </article>
          <article className="stat-card">
            <div className="stat-icon">
              <Wallet size={23} />
            </div>
            <span>{isRtl ? "مانده اقساط در انتظار" : "Pending Installment Debt"}</span>
            <strong>{formatCurrency(totalPendingDebt)}</strong>
          </article>
        </div>

        <div className="member-table-wrapper" style={{ marginTop: "1.5rem" }}>
          <table className="member-table">
            <thead>
              <tr>
                <th>{isRtl ? "نام طرح" : "Plan Name"}</th>
                <th>{isRtl ? "مدت اعتبار" : "Duration"}</th>
                <th>{isRtl ? "قیمت پایه" : "Base Price"}</th>
                <th>{isRtl ? "تعداد سفارش ثبت‌شده" : "Recorded Orders"}</th>
              </tr>
            </thead>
            <tbody>
              {plans.map((plan) => {
                const count = membershipOrders.filter((o) => o.planId === plan.id).length;
                return (
                  <tr key={plan.id}>
                    <td>
                      <strong>{isRtl ? plan.name : plan.nameEn}</strong>
                    </td>
                    <td>
                      {isRtl
                        ? `${formatNumber(plan.durationDays)} روز`
                        : `${formatNumber(plan.durationDays)} days`}
                    </td>
                    <td>{formatCurrency(plan.price)}</td>
                    <td>
                      {isRtl
                        ? `${formatNumber(count)} سفارش`
                        : `${formatNumber(count)} order(s)`}
                    </td>
                  </tr>
                );
              })}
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
          <h2>{isRtl ? "مدیریت موجودی فروشگاه" : "Live Store Inventory Management"}</h2>
          <p>
            {isRtl
              ? "موجودی واقعی متصل به فروشگاه؛ هر خرید آنلاین به صورت خودکار از این جدول کسر می‌شود و می‌توانید موجودی را شارژ کنید."
              : "Live stock synced with the Storefront; demo checkouts deduct automatically and you can restock units here."}
          </p>
        </div>

        {feedback && (
          <div className="p2-toast-inline" style={{ marginBottom: 16 }}>
            <CheckCircle2 size={16} />
            <span>{feedback}</span>
          </div>
        )}

        <div className="member-table-wrapper">
          <table className="member-table">
            <thead>
              <tr>
                <th>{isRtl ? "شناسه" : "ID"}</th>
                <th>{isRtl ? "نام محصول" : "Product"}</th>
                <th>{isRtl ? "دسته‌بندی" : "Category"}</th>
                <th>{isRtl ? "قیمت" : "Price"}</th>
                <th>{isRtl ? "موجودی زنده" : "Live Stock"}</th>
                <th>{isRtl ? "عملیات" : "Action"}</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>
                    <strong>{isRtl ? p.name : p.nameEn || p.name}</strong>
                  </td>
                  <td>{isRtl ? p.category : p.categoryEn || p.category}</td>
                  <td>{formatCurrency(p.price)}</td>
                  <td>
                    <span
                      className={`member-status ${
                        p.stock === 0
                          ? "status-danger"
                          : p.stock <= 5
                          ? "status-warning"
                          : "status-success"
                      }`}
                    >
                      {isRtl
                        ? `${formatNumber(p.stock)} عدد`
                        : `${formatNumber(p.stock)} units`}
                    </span>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="chic-btn chic-btn-ghost btn-sm"
                      onClick={() => handleRestock(p.id, isRtl ? p.name : p.nameEn || p.name)}
                    >
                      <Plus size={14} />
                      <span>{isRtl ? "شارژ ۵+ عدد" : "Restock +5"}</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (section === "exercises") {
    return <AdminExerciseManager />;
  }

  return (
    <div>
      <div className="dashboard-welcome">
        <h2>{isRtl ? "مدیریت فیت‌لند (داده‌های زنده سامانه)" : "FitLand Admin Control (Live System Data)"}</h2>
        <p>
          {isRtl
            ? "تمامی شاخص‌ها و جدول سفارش‌های زیر مستقیماً از رکوردهای ثبت‌شده در سامانه خوانده می‌شوند."
            : "All KPIs and orders below are computed live from persisted system records."}
        </p>
      </div>

      {feedback && (
        <div className="p2-toast-inline" style={{ marginBottom: 16 }}>
          <CheckCircle2 size={16} />
          <span>{feedback}</span>
        </div>
      )}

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

      {/* Live Order Lifecycle Management */}
      <div className="dashboard-panel" style={{ marginTop: "1.5rem" }}>
        <h3>{isRtl ? "مدیریت سفارش‌های ثبت‌شده (عضویت و فروشگاه)" : "Order Lifecycle Management (Membership & Store)"}</h3>
        {orders.length === 0 ? (
          <p className="text-muted">
            {isRtl ? "هنوز سفارشی ثبت نشده است." : "No orders have been placed yet."}
          </p>
        ) : (
          <div className="member-table-wrapper" style={{ marginTop: 12 }}>
            <table className="member-table">
              <thead>
                <tr>
                  <th>{isRtl ? "شماره سفارش" : "Order ID"}</th>
                  <th>{isRtl ? "مشتری" : "Customer"}</th>
                  <th>{isRtl ? "عنوان" : "Title"}</th>
                  <th>{isRtl ? "مبلغ نهایی" : "Final Total"}</th>
                  <th>{isRtl ? "تغییر وضعیت" : "Update Status"}</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((ord) => (
                  <tr key={ord.id}>
                    <td>
                      <strong>{ord.id}</strong>
                    </td>
                    <td>{ord.memberName}</td>
                    <td>{isRtl ? ord.title : ord.titleEn || ord.title}</td>
                    <td>{formatCurrency(ord.finalAmount)}</td>
                    <td>
                      <select
                        className="p2-status-select"
                        value={ord.status}
                        onChange={(e) => handleOrderStatusChange(ord.id, e.target.value)}
                      >
                        {statusOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <p className="demo-notice" style={{ marginTop: 16 }}>
        {isRtl
          ? "تمامی اعداد این داشبورد از داده‌های ثبت‌شده فعلی در LocalStorage محاسبه شده‌اند (بدون آمار جعلی)."
          : "All metrics are calculated directly from live LocalStorage records (no fabricated telemetry)."}
      </p>
    </div>
  );
}

export default AdminDashboard;
