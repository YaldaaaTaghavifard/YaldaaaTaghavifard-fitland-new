import { useState, useMemo, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ShoppingBag,
  Search,
  Star,
  Check,
  Plus,
  Minus,
  Trash2,
  X,
  Heart,
  ShieldCheck,
  Truck,
  RotateCcw,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Eye,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { dataService } from "../../services/dataService";
import MockPaymentModal from "../../components/common/MockPaymentModal";

const CATEGORY_MAP = {
  تجهیزات: "equipment",
  Equipment: "equipment",
  "لوازم ورزشی": "gear",
  Gear: "gear",
  "Training Gear": "gear",
  "لوازم جانبی": "accessories",
  Accessories: "accessories",
  Bottles: "accessories",
};

const categoryDefs = [
  { key: "all", fa: "همه", en: "All" },
  { key: "equipment", fa: "تجهیزات", en: "Equipment" },
  { key: "gear", fa: "لوازم ورزشی", en: "Training Gear" },
  { key: "accessories", fa: "لوازم جانبی", en: "Accessories" },
];

function StorePage() {
  const { t, language, isRtl, dir, formatNumber } = useLanguage();
  const [products, setProducts] = useState(() => dataService.getProducts());
  const [cart, setCart] = useState(() => dataService.getCart());
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sortBy, setSortBy] = useState("popular");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [addedItemIds, setAddedItemIds] = useState({});
  const [wishlist, setWishlist] = useState([]);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [storeAlert, setStoreAlert] = useState(null); // { type: 'error' | 'success', text }
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  useEffect(() => {
    const syncData = () => {
      setProducts(dataService.getProducts());
      setCart(dataService.getCart());
    };
    window.addEventListener("fitland_data_change", syncData);
    return () => window.removeEventListener("fitland_data_change", syncData);
  }, []);

  const showAlert = (type, text) => {
    setStoreAlert({ type, text });
    setTimeout(() => setStoreAlert(null), 5000);
  };

  const normalizedProducts = useMemo(
    () =>
      products.map((p) => ({
        ...p,
        categoryKey:
          p.categoryKey ||
          CATEGORY_MAP[p.category] ||
          CATEGORY_MAP[p.categoryEn] ||
          "accessories",
        specs: p.specs || p.description || "",
        specsEn: p.specsEn || p.descriptionEn || p.description || "",
      })),
    [products]
  );

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddToCart = (product) => {
    const res = dataService.addToCart(product.id, 1, language);
    if (!res.success) {
      showAlert("error", res.message);
      return;
    }
    setCart(res.cart);
    setAddedItemIds((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedItemIds((prev) => ({ ...prev, [product.id]: false }));
    }, 1500);
  };

  const updateQuantity = (id, delta) => {
    const res = dataService.updateCartQuantity(id, delta, language);
    if (!res.success && res.message) {
      showAlert("error", res.message);
      return;
    }
    setCart(res.cart);
  };

  const removeFromCart = (id) => {
    const updated = dataService.removeFromCart(id);
    setCart(updated);
  };

  const cartTotalCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartTotalPrice = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return normalizedProducts
      .filter((product) => {
        const matchesSearch =
          !q ||
          product.name.toLowerCase().includes(q) ||
          (product.nameEn || "").toLowerCase().includes(q) ||
          product.specs.toLowerCase().includes(q) ||
          product.specsEn.toLowerCase().includes(q) ||
          (product.category || "").toLowerCase().includes(q) ||
          (product.categoryEn || "").toLowerCase().includes(q);
        const matchesCategory =
          category === "all" || product.categoryKey === category;
        return matchesSearch && matchesCategory;
      })
      .sort((a, b) => {
        if (sortBy === "price-low") return a.price - b.price;
        if (sortBy === "price-high") return b.price - a.price;
        if (sortBy === "rating") return (b.rating || 0) - (a.rating || 0);
        return (b.reviews || 0) - (a.reviews || 0);
      });
  }, [normalizedProducts, search, category, sortBy]);

  const handleOpenCheckout = () => {
    if (cart.length === 0) {
      showAlert(
        "error",
        isRtl ? "سبد خرید شما خالی است." : "Your shopping cart is empty."
      );
      return;
    }
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const checkoutTitleFa =
    cart.length === 1
      ? cart[0].name
      : `سفارش فروشگاه فیت‌لند (${formatNumber(cartTotalCount)} کالا)`;
  const checkoutTitleEn =
    cart.length === 1
      ? cart[0].nameEn || cart[0].name
      : `FitLand Store Order (${cartTotalCount} items)`;

  return (
    <div className="store-page-wrapper">
      <section className="store-hero">
        <div className="container store-hero-inner">
          <div className="store-hero-badge">
            <Sparkles size={16} />
            <span>
              {isRtl
                ? "فروشگاه متصل به موجودی انبار و سفارش‌های پنل عضو"
                : "Connected Store with Live Inventory & Order Tracking"}
            </span>
          </div>
          <h1>
            {isRtl ? (
              <>
                فروشگاه تخصصی <span>فیت‌لند</span>
              </>
            ) : (
              <>
                <span>FitLand</span> Pro Equipment Store
              </>
            )}
          </h1>
          <p>{t("storeSubtitle")}</p>

          <div className="store-perks-strip">
            <div className="perk-item">
              <Truck size={18} />
              <span>
                {isRtl ? "کنترل لحظه‌ای موجودی انبار" : "Live Stock Validation"}
              </span>
            </div>
            <div className="perk-divider" />
            <div className="perk-item">
              <ShieldCheck size={18} />
              <span>
                {isRtl ? "صدور فاکتور یکتا + کد تخفیف" : "Unique Invoices + Coupons"}
              </span>
            </div>
            <div className="perk-divider" />
            <div className="perk-item">
              <RotateCcw size={18} />
              <span>
                {isRtl ? "ثبت خودکار در «سفارش‌های من»" : "Auto-Synced to My Orders"}
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="container store-main-content">
        {storeAlert && (
          <div
            className={`p2-store-alert ${storeAlert.type}`}
            role="status"
          >
            {storeAlert.type === "success" ? (
              <CheckCircle2 size={18} />
            ) : (
              <AlertCircle size={18} />
            )}
            <span>{storeAlert.text}</span>
            <button
              type="button"
              onClick={() => setStoreAlert(null)}
              aria-label={isRtl ? "بستن" : "Close"}
            >
              <X size={15} />
            </button>
          </div>
        )}

        <div className="store-toolbar-modern">
          <div className="store-search-wrap">
            <Search size={19} className="search-icon" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                isRtl
                  ? "جست‌وجوی نام کالا یا مشخصات (دمبل، مت، شیکر...)"
                  : "Search gear or specs (dumbbell, mat, shaker...)"
              }
            />
            {search && (
              <button
                type="button"
                className="search-clear-btn"
                onClick={() => setSearch("")}
              >
                <X size={15} />
              </button>
            )}
          </div>

          <div className="store-toolbar-actions">
            <div className="store-sort-box">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="store-sort-select"
              >
                <option value="popular">
                  {isRtl ? "مرتب‌سازی: پرفروش‌ترین" : "Sort: Most Popular"}
                </option>
                <option value="rating">
                  {isRtl ? "مرتب‌سازی: بالاترین امتیاز" : "Sort: Highest Rated"}
                </option>
                <option value="price-low">
                  {isRtl ? "مرتب‌سازی: ارزان‌ترین" : "Sort: Price Low to High"}
                </option>
                <option value="price-high">
                  {isRtl ? "مرتب‌سازی: گران‌ترین" : "Sort: Price High to Low"}
                </option>
              </select>
            </div>

            <button
              type="button"
              className="store-cart-trigger-btn"
              onClick={() => setIsCartOpen(true)}
              aria-label={t("cartTitle")}
            >
              <ShoppingBag size={20} />
              <span>{isRtl ? "سبد خرید" : "Cart"}</span>
              <span className="cart-badge-count">
                {formatNumber(cartTotalCount)}
              </span>
            </button>
          </div>
        </div>

        <div className="store-category-bar">
          {categoryDefs.map((item) => (
            <button
              key={item.key}
              className={`store-cat-chip ${category === item.key ? "active" : ""}`}
              onClick={() => setCategory(item.key)}
            >
              {isRtl ? item.fa : item.en}
              <span className="cat-count">
                {formatNumber(
                  item.key === "all"
                    ? normalizedProducts.length
                    : normalizedProducts.filter((p) => p.categoryKey === item.key)
                        .length
                )}
              </span>
            </button>
          ))}
        </div>

        <section className="store-products-grid">
          {filteredProducts.map((product) => {
            const isAdded = addedItemIds[product.id];
            const isFav = wishlist.includes(product.id);
            const outOfStock = product.stock <= 0;
            const pName = isRtl ? product.name : product.nameEn || product.name;
            const pCat = isRtl ? product.category : product.categoryEn || product.category;
            const pBadge = isRtl ? product.badge : product.badgeEn || product.badge;
            const pSpecs = isRtl ? product.specs : product.specsEn;

            return (
              <article className="chic-product-card" key={product.id}>
                <div className="product-media-box">
                  <img
                    src={product.image}
                    alt={pName}
                    loading="lazy"
                    className="product-photo"
                  />

                  {outOfStock ? (
                    <span className="product-flag-badge out-of-stock">
                      {isRtl ? "ناموجود" : "Out of Stock"}
                    </span>
                  ) : (
                    pBadge && <span className="product-flag-badge">{pBadge}</span>
                  )}

                  <button
                    type="button"
                    className={`product-wish-btn ${isFav ? "active" : ""}`}
                    onClick={() => toggleWishlist(product.id)}
                    title={
                      isFav
                        ? isRtl
                          ? "حذف از علاقه‌مندی‌ها"
                          : "Remove from wishlist"
                        : isRtl
                        ? "افزودن به علاقه‌مندی‌ها"
                        : "Add to wishlist"
                    }
                  >
                    <Heart size={16} fill={isFav ? "currentColor" : "none"} />
                  </button>

                  <button
                    type="button"
                    className="product-quick-view-btn"
                    onClick={() => setQuickViewProduct(product)}
                    title={t("quickView")}
                  >
                    <Eye size={16} />
                    <span>{t("quickView")}</span>
                  </button>
                </div>

                <div className="product-body">
                  <div className="product-meta-row">
                    <span className="product-cat-tag">{pCat}</span>
                    <span
                      className={`p2-stock-chip ${
                        outOfStock ? "empty" : product.stock <= 5 ? "low" : ""
                      }`}
                    >
                      {outOfStock
                        ? isRtl
                          ? "اتمام موجودی"
                          : "Out of stock"
                        : isRtl
                        ? `موجودی: ${formatNumber(product.stock)}`
                        : `Stock: ${formatNumber(product.stock)}`}
                    </span>
                  </div>

                  <h3 className="product-headline">
                    <Link to={`/store/${product.id}`}>{pName}</Link>
                  </h3>
                  <p className="product-subtext">{pSpecs}</p>

                  <div className="product-rating" style={{ marginBottom: 10 }}>
                    <Star size={14} className="star-icon" fill="currentColor" />
                    <span>{formatNumber(product.rating || 4.8)}</span>
                    <small>({formatNumber(product.reviews || 0)})</small>
                  </div>

                  <div className="product-footer-row">
                    <div className="product-pricing">
                      {product.originalPrice && (
                        <span className="product-old-price">
                          {formatNumber(product.originalPrice)}
                        </span>
                      )}
                      <div className="product-final-price">
                        <strong>{formatNumber(product.price)}</strong>
                        <span>{t("currency")}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={outOfStock}
                      className={`product-buy-button ${isAdded ? "added" : ""}`}
                      onClick={() => handleAddToCart(product)}
                    >
                      {outOfStock ? (
                        <span>{isRtl ? "ناموجود" : "Sold Out"}</span>
                      ) : isAdded ? (
                        <>
                          <Check size={18} />
                          <span>{isRtl ? "اضافه شد" : "Added"}</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag size={18} />
                          <span>{isRtl ? "خرید" : "Add"}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </section>

        {filteredProducts.length === 0 && (
          <div className="store-empty-results">
            <ShoppingBag size={48} className="empty-icon" />
            <h3>
              {isRtl
                ? "محصولی با این مشخصات یافت نشد"
                : "No matching products found"}
            </h3>
            <p>
              {isRtl
                ? "عبارت جست‌وجو را تغییر دهید یا فیلتر دسته‌بندی را روی «همه» بگذارید."
                : "Try adjusting your search keywords or reset the category filter to All."}
            </p>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => {
                setSearch("");
                setCategory("all");
              }}
            >
              {isRtl ? "پاک‌سازی فیلترها" : "Clear Filters"}
            </button>
          </div>
        )}

        <div className="store-safety-note">
          <ShieldCheck size={20} />
          <span>{t("demoNotice")}</span>
        </div>
      </div>

      {/* Persisted Cart Drawer */}
      {isCartOpen && (
        <div className="cart-backdrop" onClick={() => setIsCartOpen(false)}>
          <div
            className="cart-drawer-panel"
            onClick={(e) => e.stopPropagation()}
            dir={dir}
          >
            <div className="cart-drawer-header">
              <div className="cart-header-title">
                <ShoppingBag size={22} />
                <h2>{t("cartTitle")}</h2>
                <span className="cart-count-chip">
                  {formatNumber(cartTotalCount)} {isRtl ? "کالا" : "items"}
                </span>
              </div>
              <button
                type="button"
                className="cart-close-btn"
                onClick={() => setIsCartOpen(false)}
              >
                <X size={20} />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="cart-empty-body">
                <ShoppingBag size={52} className="empty-cart-icon" />
                <p>{t("cartEmpty")}</p>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setIsCartOpen(false)}
                >
                  {isRtl ? "مشاهده کاتالوگ محصولات" : "Browse Catalog"}
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items-scroll">
                  {cart.map((item) => (
                    <div className="cart-line-item" key={item.id}>
                      <img
                        src={item.image}
                        alt={isRtl ? item.name : item.nameEn || item.name}
                        className="cart-item-thumb"
                      />
                      <div className="cart-item-info">
                        <h4>{isRtl ? item.name : item.nameEn || item.name}</h4>
                        <div className="cart-item-price-unit">
                          {formatNumber(item.price)} {t("currency")}
                        </div>

                        <div className="cart-qty-row">
                          <div className="cart-qty-counter">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, -1)}
                            >
                              <Minus size={14} />
                            </button>
                            <span>{formatNumber(item.quantity)}</span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, 1)}
                            >
                              <Plus size={14} />
                            </button>
                          </div>

                          <button
                            type="button"
                            className="cart-delete-item-btn"
                            onClick={() => removeFromCart(item.id)}
                            title={t("delete")}
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="cart-drawer-footer">
                  <div className="cart-shipping-notice">
                    <Truck size={16} />
                    <span>
                      {isRtl
                        ? "کدهای تخفیف (FITLAND10 / WELCOME15) در مرحله تسویه قابل اعمال هستند"
                        : "Demo coupons (FITLAND10 / WELCOME15) can be applied at checkout"}
                    </span>
                  </div>

                  <div className="cart-total-row">
                    <span>
                      {isRtl ? "جمع سبد خرید:" : "Cart Subtotal:"}
                    </span>
                    <strong>
                      {formatNumber(cartTotalPrice)} {t("currency")}
                    </strong>
                  </div>

                  <button
                    type="button"
                    className="btn btn-primary cart-checkout-btn"
                    onClick={handleOpenCheckout}
                  >
                    {t("checkout")}
                    {isRtl ? <ArrowLeft size={18} /> : <ArrowRight size={18} />}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Quick View Modal */}
      {quickViewProduct && (
        <div
          className="modal-backdrop"
          onClick={() => setQuickViewProduct(null)}
        >
          <div
            className="quick-view-card"
            onClick={(e) => e.stopPropagation()}
            dir={dir}
          >
            <button
              type="button"
              className="modal-close-button"
              onClick={() => setQuickViewProduct(null)}
            >
              <X size={20} />
            </button>

            <div className="quick-view-grid">
              <div className="quick-view-gallery">
                <img
                  src={quickViewProduct.image}
                  alt={isRtl ? quickViewProduct.name : quickViewProduct.nameEn}
                  className="quick-view-main-image"
                />
              </div>

              <div className="quick-view-details">
                <span className="product-cat-tag">
                  {isRtl
                    ? quickViewProduct.category
                    : quickViewProduct.categoryEn}
                </span>
                <h2>
                  {isRtl ? quickViewProduct.name : quickViewProduct.nameEn}
                </h2>

                <div className="product-rating" style={{ margin: "10px 0 16px" }}>
                  <Star size={16} className="star-icon" fill="currentColor" />
                  <strong>{formatNumber(quickViewProduct.rating || 4.8)}</strong>
                  <span>
                    ({formatNumber(quickViewProduct.reviews || 0)}{" "}
                    {isRtl ? "دیدگاه کاربران" : "user reviews"})
                  </span>
                </div>

                <p className="quick-view-desc">
                  {isRtl ? quickViewProduct.specs : quickViewProduct.specsEn}
                </p>

                <div className="quick-view-features">
                  <div>
                    <Check size={16} color="var(--primary)" />
                    <span>
                      {isRtl
                        ? `موجودی لحظه‌ای انبار: ${formatNumber(quickViewProduct.stock)} عدد`
                        : `Live inventory stock: ${formatNumber(quickViewProduct.stock)} units`}
                    </span>
                  </div>
                  <div>
                    <Check size={16} color="var(--primary)" />
                    <span>
                      {isRtl
                        ? "کسر خودکار انبار و صدور سفارش پس از پرداخت دمو"
                        : "Automatic stock deduction & order tracking upon demo checkout"}
                    </span>
                  </div>
                </div>

                <div className="quick-view-price-box">
                  <div className="product-final-price">
                    <strong>{formatNumber(quickViewProduct.price)}</strong>
                    <span>{t("currency")}</span>
                  </div>
                  {quickViewProduct.originalPrice && (
                    <span className="product-old-price">
                      {formatNumber(quickViewProduct.originalPrice)}{" "}
                      {t("currency")}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  disabled={quickViewProduct.stock <= 0}
                  className="btn btn-primary"
                  style={{ width: "100%", padding: "14px", marginTop: "16px" }}
                  onClick={() => {
                    handleAddToCart(quickViewProduct);
                    setQuickViewProduct(null);
                  }}
                >
                  <ShoppingBag size={18} />
                  {quickViewProduct.stock <= 0
                    ? isRtl
                      ? "ناموجود"
                      : "Out of Stock"
                    : t("addToCart")}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Real Transactional MockPaymentModal for Store Cart */}
      <MockPaymentModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        item={{
          title: checkoutTitleFa,
          titleEn: checkoutTitleEn,
          price: cartTotalPrice,
          type: "product",
          items: cart,
        }}
        onSuccess={(inv, ord) => {
          dataService.clearCart();
          setCart([]);
          setProducts(dataService.getProducts());
          showAlert(
            "success",
            isRtl
              ? `سفارش ${ord.id} و فاکتور ${inv.id} با موفقیت ثبت شد و موجودی انبار به‌روزرسانی گردید.`
              : `Order ${ord.id} and invoice ${inv.id} recorded successfully; inventory updated.`
          );
        }}
      />
    </div>
  );
}

export default StorePage;
