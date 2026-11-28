import { Link } from "react-router-dom";
import { ArrowRight, ArrowLeft, SearchX } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

function NotFoundPage() {
  const { isRtl } = useLanguage();

  return (
    <section className="not-found-page">
      <SearchX size={64} />

      <h1>{isRtl ? "۴۰۴" : "404"}</h1>

      <h2>{isRtl ? "صفحه موردنظر پیدا نشد!" : "Page Not Found"}</h2>

      <p>
        {isRtl
          ? "ممکن است آدرس واردشده اشتباه باشد یا صفحه هنوز ساخته نشده باشد."
          : "The page you are looking for may have been moved or does not exist."}
      </p>

      <Link to="/" className="btn btn-primary">
        {isRtl ? <ArrowRight size={18} /> : <ArrowLeft size={18} />}
        {isRtl ? "بازگشت به صفحه اصلی" : "Back to Home"}
      </Link>
    </section>
  );
}

export default NotFoundPage;