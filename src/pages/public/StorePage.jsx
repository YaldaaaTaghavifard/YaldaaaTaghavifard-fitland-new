import { useState, useMemo } from "react";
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
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

const initialProducts = [
  {
    id: "prod-1",
    name: "دمبل متغیر ۱۲ حالته حرفه‌ای",
    nameEn: "Pro 12-Mode Adjustable Dumbbell",
    categoryKey: "equipment",
    category: "تجهیزات",
    categoryEn: "Equipment",
    price: 1850000,
    originalPrice: 2200000,
    badge: "پرفروش",
    badgeEn: "Best Seller",
    rating: 4.9,
    reviews: 58,
    specs: "تنظیم وزن سریع ۲.۵ تا ۲۴ کیلوگرم با روکش ضدزنگ و ارگونومیک",
    specsEn: "Quick-dial adjustment from 2.5 to 24 kg with ergonomic anti-rust grip",
    image: "https://images.unsplash.com/photo-1586401100295-7a8096fd231a?w=700&auto=format&fit=crop&q=80",
  },
  {
    id: "prod-2",
    name: "مت یوگا TPE دولایه ضدلغزش",
    nameEn: "Dual-Layer Anti-Slip TPE Yoga Mat",
    categoryKey: "gear",
    category: "لوازم ورزشی",
    categoryEn: "Training Gear",
    price: 650000,
    originalPrice: 780000,
    badge: "پیشنهاد مربی",
    badgeEn: "Coach Pick",
    rating: 4.8,
    reviews: 42,
    specs: "ضخامت ۸ میلی‌متر، متریال آنتی‌باکتریال و کاملاً ضدلغزش",
    specsEn: "8mm high-density antibacterial cushioning with non-slip texture",
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=700&auto=format&fit=crop&q=80",
  },
  {
    id: "prod-3",
    name: "شیکر و قمقمه مات ورزشی ۷۰۰ml",
    nameEn: "Matte Leak-Proof Gym Shaker 700ml",
    categoryKey: "accessories",
    category: "لوازم جانبی",
    categoryEn: "Accessories",
    price: 320000,
    originalPrice: 390000,
    badge: "تخفیف ویژه",
    badgeEn: "Special Offer",
    rating: 4.7,
    reviews: 31,
    specs: "دوجداره عایق، بدون نشتی به همراه توری همزن استیل ضدزنگ",
    specsEn: "Double-wall insulated, 100% leak-proof with stainless steel mixing ball",
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=700&auto=format&fit=crop&q=80",
  },
  {
    id: "prod-4",
    name: "پک ۵ عددی کش‌های مقاومتی لوپ",
    nameEn: "5-Piece Resistance Loop Band Set",
    categoryKey: "equipment",
    category: "تجهیزات",
    categoryEn: "Equipment",
    price: 280000,
    originalPrice: 340000,
    badge: "محبوب",
    badgeEn: "Popular",
    rating: 4.9,
    reviews: 64,
    specs: "۵ سطح کشسانی مختلف از سبک تا سنگین با کیف مخصوص حمل",
    specsEn: "5 progressive resistance bands from light to heavy with carry pouch",
    image: "https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=700&auto=format&fit=crop&q=80",
  },
  {
    id: "prod-5",
    name: "طناب ورزشی سرعتی بلبرینگی",
    nameEn: "Pro Bearing Speed Jump Rope",
    categoryKey: "accessories",
    category: "لوازم جانبی",
    categoryEn: "Accessories",
    price: 190000,
    originalPrice: null,
    badge: "ارسال سریع",
    badgeEn: "Fast Delivery",
    rating: 4.6,
    reviews: 19,
    specs: "سیم فولادی روکش‌دار با قابلیت تنظیم طول و چرخش ۳۶۰ درجه",
    specsEn: "Coated steel cable with 360° dual bearings and adjustable length",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=700&auto=format&fit=crop&q=80",
  },
  {
    id: "prod-6",
    name: "دستکش بدنسازی چرم تنفسی با مچ‌بند",
    nameEn: "Breathable Leather Lifting Gloves",
    categoryKey: "gear",
    category: "لوازم ورزشی",
    categoryEn: "Training Gear",
    price: 490000,
    originalPrice: 590000,
    badge: "کیفیت برتر",
    badgeEn: "Top Quality",
    rating: 4.8,
    reviews: 27,
    specs: "پد ژله‌ای ضدتاول کف دست همراه مچ‌بند کشی بلند حمایتی",
    specsEn: "Anti-blister gel palms with integrated wrist support wraps",
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=700&auto=format&fit=crop&q=80",
  },
  {
    id: "prod-7",
    name: "فوم رولر ماساژ عضلانی ریکاوری",
    nameEn: "Deep-Tissue Recovery Foam Roller",
    categoryKey: "equipment",
    category: "تجهیزات",
    categoryEn: "Equipment",
    price: 520000,
    originalPrice: null,
    badge: "جدید",
    badgeEn: "New Arrival",
    rating: 4.7,
    reviews: 15,
    specs: "طراحی برجسته ارگونومیک مناسب رفع گرفتگی و تسریع ریکاوری",
    specsEn: "Ergonomic textured surface engineered to release knots and speed recovery",
    image: "https://images.unsplash.com/photo-1600881333168-2ef49b341f30?w=700&auto=format&fit=crop&q=80",
  },
  {
    id: "prod-8",
    name: "مچ‌بند هوشمند ورزشی ضدآب",
    nameEn: "Waterproof Smart Fitness Band",
    categoryKey: "accessories",
    category: "لوازم جانبی",
    categoryEn: "Accessories",
    price: 2450000,
    originalPrice: 2890000,
    badge: "فناوری روز",
    badgeEn: "Smart Tech",
    rating: 4.9,
    reviews: 83,
    specs: "سنجش ضربان قلب، کالری‌سنج و پایش هوشمند حرکات ورزشی",
    specsEn: "Real-time heart rate, calorie burn, and automated workout tracking",
    image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=700&auto=format&fit=crop&q=80",
  },
];

const categoryDefs = [
  { key: "all", fa: "همه", en: "All" },
  { key: "equipment", fa: "تجهیزات", en: "Equipment" },
  { key: "gear", fa: "لوازم ورزشی", en: "Training Gear" },
  { key: "accessories", fa: "لوازم جانبی", en: "Accessories" },
];

function StorePage() {
  const { t, isRtl, dir, formatNumber } = useLanguage();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sortBy, setSortBy] = useState("popular");
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [addedItemIds, setAddedItemIds] = useState({});
  const [wishlist, setWishlist] = useState([]);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [orderCompleted, setOrderCompleted] = useState(false);

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addToCart = (product) => {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);
      if (existing) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...current, { ...product, quantity: 1 }];
    });

    setAddedItemIds((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedItemIds((prev) => ({ ...prev, [product.id]: false }));
    }, 1600);
  };

  const updateQuantity = (id, delta) => {
    setCart((current) =>
      current
        .map((item) => {
          if (item.id === id) {
            const nextQty = item.quantity + delta;
            return nextQty > 0 ? { ...item, quantity: nextQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const removeFromCart = (id) => {
    setCart((current) => current.filter((item) => item.id !== id));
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
    return initialProducts
      .filter((product) => {
        const matchesSearch =
          !q ||
          product.name.toLowerCase().includes(q) ||
          product.nameEn.toLowerCase().includes(q) ||
          product.specs.toLowerCase().includes(q) ||
          product.specsEn.toLowerCase().includes(q) ||
          product.category.toLowerCase().includes(q) ||
          product.categoryEn.toLowerCase().includes(q);
        const matchesCategory =
          category === "all" || product.categoryKey === category;
        return matchesSearch && matchesCategory;
      })
      .sort((a, b) => {
        if (sortBy === "price-low") return a.price - b.price;
        if (sortBy === "price-high") return b.price - a.price;
        if (sortBy === "rating") return b.rating - a.rating;
        return b.reviews - a.reviews;
      });
  }, [search, category, sortBy]);

  const handleCheckout = () => {
    setOrderCompleted(true);
    setCart([]);
    setTimeout(() => {
      setOrderCompleted(false);
      setIsCartOpen(false);
    }, 2500);
  };

  return (
    <div className="store-page-wrapper">
      <section className="store-hero">
        <div className="container store-hero-inner">
          <div className="store-hero-badge">
            <Sparkles size={16} />
            <span>
              {isRtl
                ? "تجهیزات اورجینال و استاندارد تناسب اندام"
                : "Authentic Certified Fitness Equipment"}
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
                {isRtl ? "ارسال سریع سراسر کشور" : "Fast Nationwide Delivery"}
              </span>
            </div>
            <div className="perk-divider" />
            <div className="perk-item">
              <ShieldCheck size={18} />
              <span>
                {isRtl ? "ضمانت اصالت و سلامت فیزیکی" : "Authenticity Guarantee"}
              </span>
            </div>
            <div className="perk-divider" />
            <div className="perk-item">
              <RotateCcw size={18} />
              <span>
                {isRtl ? "۷ روز ضمانت بازگشت وجه" : "7-Day Return Policy"}
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="container store-main-content">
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
                    ? initialProducts.length
                    : initialProducts.filter((p) => p.categoryKey === item.key).length
                )}
              </span>
            </button>
          ))}
        </div>

        <section className="store-products-grid">
          {filteredProducts.map((product) => {
            const isAdded = addedItemIds[product.id];
            const isFav = wishlist.includes(product.id);
            const pName = isRtl ? product.name : product.nameEn;
            const pCat = isRtl ? product.category : product.categoryEn;
            const pBadge = isRtl ? product.badge : product.badgeEn;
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

                  {pBadge && (
                    <span className="product-flag-badge">{pBadge}</span>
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
                    <div className="product-rating">
                      <Star size={14} className="star-icon" fill="currentColor" />
                      <span>{formatNumber(product.rating)}</span>
                      <small>({formatNumber(product.reviews)})</small>
                    </div>
                  </div>

                  <h3 className="product-headline">
                    <Link to={`/store/${product.id}`}>{pName}</Link>
                  </h3>
                  <p className="product-subtext">{pSpecs}</p>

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
                      className={`product-buy-button ${isAdded ? "added" : ""}`}
                      onClick={() => addToCart(product)}
                    >
                      {isAdded ? (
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

      {/* Cart Drawer */}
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

            {orderCompleted ? (
              <div className="cart-success-state">
                <div className="success-icon-wrap">
                  <Check size={36} />
                </div>
                <h3>
                  {isRtl
                    ? "سفارش آزمایشی با موفقیت ثبت شد!"
                    : "Demo Order Placed Successfully!"}
                </h3>
                <p>
                  {isRtl
                    ? "از خرید شما در نسخه نمایشی فیت‌لند متشکریم."
                    : "Thank you for testing the FitLand academic demo store."}
                </p>
              </div>
            ) : cart.length === 0 ? (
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
                        alt={isRtl ? item.name : item.nameEn}
                        className="cart-item-thumb"
                      />
                      <div className="cart-item-info">
                        <h4>{isRtl ? item.name : item.nameEn}</h4>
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
                        ? "ارسال رایگان ویژه سفارش‌های فیت‌لند"
                        : "Free shipping on FitLand demo orders"}
                    </span>
                  </div>

                  <div className="cart-total-row">
                    <span>
                      {isRtl ? "مبلغ قابل پرداخت:" : "Total Payable:"}
                    </span>
                    <strong>
                      {formatNumber(cartTotalPrice)} {t("currency")}
                    </strong>
                  </div>

                  <button
                    type="button"
                    className="btn btn-primary cart-checkout-btn"
                    onClick={handleCheckout}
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
                  <strong>{formatNumber(quickViewProduct.rating)}</strong>
                  <span>
                    ({formatNumber(quickViewProduct.reviews)}{" "}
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
                        ? "ارسال سریع اکسپرس در بسته‌بندی ایمن"
                        : "Fast express delivery in protective packaging"}
                    </span>
                  </div>
                  <div>
                    <Check size={16} color="var(--primary)" />
                    <span>
                      {isRtl
                        ? "تست و اصالت فیزیکی قبل از ارسال"
                        : "Quality & authenticity verified before dispatch"}
                    </span>
                  </div>
                  <div>
                    <Check size={16} color="var(--primary)" />
                    <span>
                      {isRtl
                        ? "پشتیبانی و مشاوره رایگان تمرینی"
                        : "Complimentary coach gear sizing guidance"}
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
                  className="btn btn-primary"
                  style={{ width: "100%", padding: "14px", marginTop: "16px" }}
                  onClick={() => {
                    addToCart(quickViewProduct);
                    setQuickViewProduct(null);
                  }}
                >
                  <ShoppingBag size={18} />
                  {t("addToCart")}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default StorePage;
