import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ShoppingBag,
  Check,
  ShieldCheck,
  Truck,
  RotateCcw,
  ArrowRight,
  ArrowLeft,
  CreditCard,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { dataService } from "../../services/dataService";
import MockPaymentModal from "../../components/common/MockPaymentModal";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const { t, language, formatCurrency, formatNumber, isRtl } = useLanguage();

  const [product, setProduct] = useState(() => dataService.getProductById(id));
  const [added, setAdded] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

  useEffect(() => {
    const refresh = () => setProduct(dataService.getProductById(id));
    refresh();
    window.addEventListener("fitland_data_change", refresh);
    return () => window.removeEventListener("fitland_data_change", refresh);
  }, [id]);

  if (!product) {
    return (
      <div className="page-container text-center py-16">
        <h2>{isRtl ? "کالای موردنظر یافت نشد." : "Product not found."}</h2>
        <Link to="/store" className="chic-btn chic-btn-primary mt-4">
          {isRtl ? "بازگشت به فروشگاه" : "Back to Store"}
        </Link>
      </div>
    );
  }

  const outOfStock = product.stock <= 0;
  const displayName = isRtl ? product.name : product.nameEn || product.name;
  const displayCat = isRtl ? product.category : product.categoryEn || product.category;
  const displayDesc = isRtl
    ? product.description
    : product.descriptionEn || product.description;
  const displayBadge = isRtl ? product.badge : product.badgeEn || product.badge;

  const handleAddToCart = () => {
    const res = dataService.addToCart(product.id, 1, language);
    if (!res.success) {
      setFeedback({ type: "error", text: res.message });
      return;
    }
    setAdded(true);
    setFeedback({
      type: "success",
      text: isRtl
        ? "کالا به سبد خرید اضافه شد. می‌توانید از صفحه فروشگاه تسویه کنید."
        : "Added to your persisted cart. You can check out from the Store drawer.",
    });
    setTimeout(() => setAdded(false), 2200);
  };

  return (
    <div className="page-container product-details-page">
      <div className="back-link-wrapper">
        <Link to="/store" className="back-link">
          {isRtl ? <ArrowRight size={16} /> : <ArrowLeft size={16} />}
          <span>{isRtl ? "بازگشت به فروشگاه" : "Back to Store"}</span>
        </Link>
      </div>

      {feedback && (
        <div className={`p2-store-alert ${feedback.type}`} style={{ marginBottom: 18 }}>
          {feedback.type === "success" ? (
            <CheckCircle2 size={18} />
          ) : (
            <AlertCircle size={18} />
          )}
          <span>{feedback.text}</span>
        </div>
      )}

      <div className="product-details-grid">
        <div className="product-gallery-frame">
          <img
            src={product.image}
            alt={displayName}
            className="product-gallery-img"
          />
          {displayBadge && (
            <span className="product-flag-badge">{displayBadge}</span>
          )}
        </div>

        <div className="product-info-col">
          <span className="product-cat-label">{displayCat}</span>
          <h1 className="product-main-name">{displayName}</h1>

          <div className="product-rating-row">
            <div className="stars-cluster">
              {"★".repeat(Math.round(product.rating || 4.8))}
            </div>
            <strong>{formatNumber(product.rating || 4.8)}</strong>
            <span>
              ({formatNumber(product.reviews || 0)}{" "}
              {isRtl ? "دیدگاه خریداران تاییدشده" : "verified buyer reviews"})
            </span>
          </div>

          <div className="product-pricing-box">
            <div className="prices-group">
              <strong className="current-price">
                {formatCurrency(product.price)}
              </strong>
              {product.originalPrice && (
                <span className="old-strikethrough-price">
                  {formatCurrency(product.originalPrice)}
                </span>
              )}
            </div>
            <span className={`stock-status ${outOfStock ? "out-of-stock" : "in-stock"}`}>
              {outOfStock
                ? isRtl
                  ? "✕ اتمام موجودی انبار"
                  : "✕ Currently Out of Stock"
                : isRtl
                ? `✓ موجود در انبار مرکزی (${formatNumber(product.stock)} عدد)`
                : `✓ In Stock (${formatNumber(product.stock)} units available)`}
            </span>
          </div>

          <p className="product-long-desc">{displayDesc}</p>

          <div className="product-specs-list">
            <h4>
              {isRtl
                ? "مشخصات و استانداردهای کیفی:"
                : "Quality Standards & Specifications:"}
            </h4>
            <ul>
              <li>
                <strong>{isRtl ? "متریال:" : "Material:"}</strong>{" "}
                {isRtl
                  ? "درجه ۱ صادراتی، بدون بو و حساسیت پوستی"
                  : "Export-grade, hypoallergenic, odor-free build"}
              </li>
              <li>
                <strong>{isRtl ? "گارانتی:" : "Warranty:"}</strong>{" "}
                {isRtl
                  ? "۶ ماه تعویض بی‌قیدوشرط فیت‌لند"
                  : "6-month unconditional FitLand replacement warranty"}
              </li>
              <li>
                <strong>{isRtl ? "ارسال:" : "Shipping:"}</strong>{" "}
                {isRtl
                  ? "ارسال فوری ۲ ساعته در شهر یزد / ۲ روزه سراسر کشور"
                  : "2-hour express in Yazd / 2-day nationwide shipping"}
              </li>
              <li>
                <strong>{isRtl ? "امکان خرید اقساطی:" : "Installments:"}</strong>{" "}
                {isRtl
                  ? "بله، در اقساط ۲ تا ۴ ماهه بدون سود (دمو)"
                  : "Yes — 2 to 4 demo monthly installments"}
              </li>
            </ul>
          </div>

          <div className="product-actions-group">
            <button
              type="button"
              disabled={outOfStock}
              className="chic-btn chic-btn-ghost btn-lg"
              onClick={handleAddToCart}
            >
              {added ? (
                <>
                  <Check size={18} className="text-emerald-500" />
                  <span className="text-emerald-500">{t("addedToCart")}</span>
                </>
              ) : (
                <>
                  <ShoppingBag size={18} />
                  <span>{outOfStock ? (isRtl ? "ناموجود" : "Out of Stock") : t("addToCart")}</span>
                </>
              )}
            </button>

            <button
              type="button"
              disabled={outOfStock}
              className="chic-btn chic-btn-primary btn-lg"
              onClick={() => setIsPaymentModalOpen(true)}
            >
              <CreditCard size={18} />
              <span>
                {isRtl
                  ? "خرید فوری (نقدی یا اقساطی)"
                  : "Instant Buy (Full or Installments)"}
              </span>
            </button>
          </div>

          <div className="trust-features-strip">
            <div className="trust-feat-item">
              <Truck size={18} />
              <span>{isRtl ? "ارسال سریع و مطمئن" : "Fast & Safe Delivery"}</span>
            </div>
            <div className="trust-feat-item">
              <ShieldCheck size={18} />
              <span>{isRtl ? "تضمین اصالت کالا" : "Verified Authenticity"}</span>
            </div>
            <div className="trust-feat-item">
              <RotateCcw size={18} />
              <span>{isRtl ? "۷ روز ضمانت بازگشت" : "7-Day Return Guarantee"}</span>
            </div>
          </div>
        </div>
      </div>

      <MockPaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        item={{
          title: product.name,
          titleEn: product.nameEn,
          price: product.price,
          type: "product",
          items: [
            {
              id: product.id,
              name: product.name,
              nameEn: product.nameEn,
              price: product.price,
              quantity: 1,
            },
          ],
        }}
        onSuccess={(inv, ord) => {
          setProduct(dataService.getProductById(id));
          setFeedback({
            type: "success",
            text: isRtl
              ? `سفارش ${ord.id} و فاکتور ${inv.id} با موفقیت ثبت و موجودی انبار کسر شد.`
              : `Order ${ord.id} and invoice ${inv.id} saved; stock updated.`,
          });
        }}
      />
    </div>
  );
}
