import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export default function ContactPage() {
  const { t, isRtl } = useLanguage();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 4000);
  };

  return (
    <div className="page-container contact-page">
      <section className="page-hero">
        <span className="eyebrow">{t("navContact")}</span>
        <h1>{isRtl ? "ارتباط با تیم فیت‌لند" : "Contact the FitLand Team"}</h1>
        <p>
          {isRtl
            ? "پرسش، پیشنهاد همکاری یا نیاز به راهنمایی دارید؟ مشتاقانه پاسخگوی شما هستیم."
            : "Have a question, partnership inquiry, or need support? Our team is here to help."}
        </p>
      </section>

      <div className="contact-grid">
        <div className="contact-info-col">
          <div className="contact-card">
            <h3>{isRtl ? "راه‌های ارتباطی مستقیم" : "Direct Channels"}</h3>
            <p>
              {isRtl
                ? "تیم پشتیبانی فیت‌لند همه‌روزه از ساعت ۸ صبح تا ۱۰ شب آماده پاسخگویی به ورزشکاران، مربیان و مدیران باشگاه‌هاست."
                : "FitLand support is available daily from 8:00 AM to 10:00 PM for athletes, coaches, and gym partners."}
            </p>

            <div className="contact-list">
              <div className="contact-item">
                <div className="contact-icon bg-orange">
                  <Phone size={18} />
                </div>
                <div>
                  <small>{isRtl ? "تلفن تماس پشتیبانی" : "Support Phone"}</small>
                  <strong dir="ltr">{isRtl ? "۰۲۱-۱۲۳۴۵۶۷۸" : "+98 21-1234-5678"}</strong>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon bg-blue">
                  <Mail size={18} />
                </div>
                <div>
                  <small>{isRtl ? "ایمیل سازمانی" : "Official Email"}</small>
                  <strong>support@fitland.ir</strong>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon bg-green">
                  <MapPin size={18} />
                </div>
                <div>
                  <small>{isRtl ? "آدرس مرکز نوآوری" : "Innovation Hub Address"}</small>
                  <strong>
                    {isRtl
                      ? "یزد، صفاییه، دانشگاه یزد، مرکز فناوری و کارآفرینی"
                      : "Yazd University Innovation & Entrepreneurship Hub, Yazd"}
                  </strong>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon bg-purple">
                  <Clock size={18} />
                </div>
                <div>
                  <small>{isRtl ? "ساعات پاسخگویی" : "Support Hours"}</small>
                  <strong>
                    {isRtl
                      ? "شنبه تا پنجشنبه: ۸:۰۰ الی ۲۲:۰۰"
                      : "Saturday – Thursday: 08:00 – 22:00"}
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-form-col">
          <div className="contact-form-card">
            <h3>{isRtl ? "ارسال پیام آنلاین" : "Send an Online Message"}</h3>
            <p>
              {isRtl
                ? "فرم زیر را تکمیل کنید تا کارشناسان ما در سریع‌ترین زمان با شما تماس بگیرند."
                : "Fill out the form below and our specialists will get back to you promptly."}
            </p>

            {submitted ? (
              <div className="contact-success-banner">
                <CheckCircle2 size={36} className="text-emerald-500" />
                <h4>
                  {isRtl
                    ? "پیام شما با موفقیت ثبت شد!"
                    : "Your message was sent successfully!"}
                </h4>
                <p>
                  {isRtl
                    ? "پاسخ پیام شما به زودی به ایمیلتان ارسال خواهد شد."
                    : "We will reply to your email address shortly."}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label>{t("nameLabel")} *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder={t("namePlaceholder")}
                  />
                </div>

                <div className="form-group">
                  <label>{t("emailLabel")} *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder={t("emailPlaceholder")}
                  />
                </div>

                <div className="form-group">
                  <label>{isRtl ? "موضوع پیام" : "Subject"}</label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder={
                      isRtl
                        ? "مانند: درخواست همکاری مربیگری یا پشتیبانی پرداخت"
                        : "e.g. Coaching partnership or installment support"
                    }
                  />
                </div>

                <div className="form-group">
                  <label>{isRtl ? "متن پیام شما *" : "Your Message *"}</label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={
                      isRtl
                        ? "پیام، سوال یا پیشنهاد خود را بنویسید..."
                        : "Write your message, question, or feedback..."
                    }
                  />
                </div>

                <button type="submit" className="chic-btn chic-btn-primary w-full">
                  <Send size={16} />
                  <span>{isRtl ? "ارسال پیام" : "Send Message"}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
