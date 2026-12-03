import { useState, useMemo, useEffect, useRef } from "react";
import {
  Briefcase,
  Layers,
  TrendingUp,
  Users,
  Target,
  ShieldCheck,
  MapPin,
  Sparkles,
  Calculator,
  CheckCircle2,
  AlertTriangle,
  Play,
  RotateCcw,
  Plus,
  Trash2,
  GraduationCap,
  Award,
  Check,
  Clock,
  Lock,
  GitBranch,
  Pencil,
  X,
  ExternalLink,
  Link2,
  Info,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { dataService } from "../../services/dataService";
import { businessCaseContent } from "../../translations/businessCaseContent";
import { phase2BusinessData } from "../../data/phase2BusinessData";
import ScenarioRunnerModal from "../../components/common/ScenarioRunnerModal";
import EconomicBenefitsCalculator from "../../components/business/EconomicBenefitsCalculator";
import InteractiveFlowDiagrams from "../../components/business/InteractiveFlowDiagrams";

const TAB_ICONS = {
  discovery: Target,
  value: Sparkles,
  intermediary: GitBranch,
  bmc: Layers,
  competitors: TrendingUp,
  personas: Users,
  marketing: Briefcase,
  economics: Calculator,
  security: ShieldCheck,
  roadmap: MapPin,
};

const BMC_META_MAP = {
  keyPartnerships: "kp",
  keyActivities: "ka",
  keyResources: "kr",
  valuePropositions: "vp",
  customerRelationships: "cr",
  channels: "ch",
  customerSegments: "cs",
  costStructure: "cst",
  revenueStreams: "rs",
};

export default function BusinessCasePage() {
  const { t, language, isRtl, formatCurrency, formatNumber } = useLanguage();
  const content = businessCaseContent[language] || businessCaseContent.fa;
  const p2 = phase2BusinessData[language] || phase2BusinessData.fa;
  const contentSectionRef = useRef(null);

  const [activeTab, setActiveTab] = useState("discovery");
  const [isScenarioModalOpen, setIsScenarioModalOpen] = useState(false);

  // Editable BMC state synced with active language
  const [bmc, setBmc] = useState(() => dataService.getBMC(language));
  const [selectedBmcBlock, setSelectedBmcBlock] = useState("valuePropositions");
  const [editingBlock, setEditingBlock] = useState(null);
  const [newItemText, setNewItemText] = useState("");
  const [editingItem, setEditingItem] = useState(null); // { blockKey, index, text }
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [bmcFeedback, setBmcFeedback] = useState("");

  useEffect(() => {
    setBmc(dataService.getBMC(language));
    setEditingBlock(null);
    setNewItemText("");
    setEditingItem(null);
    setConfirmResetOpen(false);
  }, [language]);

  // Build enhanced 10-tab navigation (inserting Intermediary & Flows right after Value)
  const enhancedTabs = useMemo(() => {
    const intermediaryTab = {
      id: "intermediary",
      num: isRtl ? "۳" : "3",
      label: isRtl ? "واسطه‌گری و جریان‌ها" : "Intermediary & Flows",
    };
    const result = [];
    let counter = 1;
    for (const tab of content.tabs) {
      result.push({ ...tab, num: formatNumber(counter++) });
      if (tab.id === "value") {
        result.push({ ...intermediaryTab, num: formatNumber(counter++) });
      }
    }
    return result;
  }, [content.tabs, isRtl, formatNumber]);

  // Interactive Unit Economics Calculator State (Hypothetical)
  const [calcActiveUsers, setCalcActiveUsers] = useState(1200);
  const [calcMonthlySubPrice, setCalcMonthlySubPrice] = useState(1200000);
  const [calcChurnRate, setCalcChurnRate] = useState(4.0);
  const [calcCac, setCalcCac] = useState(450000);

  const economics = useMemo(() => {
    const arpu = calcMonthlySubPrice;
    const churnDecimal = Math.max(0.005, calcChurnRate / 100);
    const averageLifespanMonths = 1 / churnDecimal;
    const ltv = Math.round(arpu * averageLifespanMonths);
    const ltvCacRatio = (ltv / Math.max(1, calcCac)).toFixed(1);

    const monthlyGrossRevenue = Math.round(calcActiveUsers * arpu);
    const annualRunRate = monthlyGrossRevenue * 12;
    const paybackPeriodMonths = (calcCac / Math.max(1, arpu)).toFixed(1);

    return {
      arpu,
      averageLifespanMonths: averageLifespanMonths.toFixed(1),
      ltv,
      ltvCacRatio,
      monthlyGrossRevenue,
      annualRunRate,
      paybackPeriodMonths,
      healthyRatio: Number(ltvCacRatio) >= 3,
    };
  }, [calcActiveUsers, calcMonthlySubPrice, calcChurnRate, calcCac]);

  const jumpToTab = (tabId) => {
    setActiveTab(tabId);
    setTimeout(() => {
      contentSectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 60);
  };

  const showBmcToast = (msg) => {
    setBmcFeedback(msg);
    setTimeout(() => setBmcFeedback(""), 3200);
  };

  const handleAddBmcItem = (blockKey) => {
    const trimmed = newItemText.trim();
    if (!trimmed) return;
    const updated = {
      ...bmc,
      [blockKey]: [...(bmc[blockKey] || []), trimmed],
    };
    setBmc(updated);
    dataService.updateBMC(updated, language);
    setNewItemText("");
    setEditingBlock(null);
    showBmcToast(
      isRtl ? "مورد جدید با موفقیت در بوم ذخیره شد." : "New item saved to BMC."
    );
  };

  const handleStartEditItem = (blockKey, index, text) => {
    setEditingItem({ blockKey, index, text });
    setSelectedBmcBlock(blockKey);
  };

  const handleSaveEditItem = () => {
    if (!editingItem || !editingItem.text.trim()) return;
    const { blockKey, index, text } = editingItem;
    const updated = {
      ...bmc,
      [blockKey]: (bmc[blockKey] || []).map((item, i) =>
        i === index ? text.trim() : item
      ),
    };
    setBmc(updated);
    dataService.updateBMC(updated, language);
    setEditingItem(null);
    showBmcToast(
      isRtl ? "تغییر مورد بوم در حافظه محلی ذخیره شد." : "BMC item updated in LocalStorage."
    );
  };

  const handleRemoveBmcItem = (blockKey, index) => {
    const updated = {
      ...bmc,
      [blockKey]: (bmc[blockKey] || []).filter((_, i) => i !== index),
    };
    setBmc(updated);
    dataService.updateBMC(updated, language);
    if (
      editingItem &&
      editingItem.blockKey === blockKey &&
      editingItem.index === index
    ) {
      setEditingItem(null);
    }
    showBmcToast(isRtl ? "مورد انتخاب‌شده حذف شد." : "Item removed from BMC.");
  };

  const handleConfirmResetBMC = () => {
    const resetData = dataService.resetBMC(language);
    setBmc(resetData);
    setEditingBlock(null);
    setEditingItem(null);
    setNewItemText("");
    setConfirmResetOpen(false);
    showBmcToast(
      isRtl
        ? "بوم مدل کسب‌وکار به حالت پیش‌فرض علمی بازنشانی شد."
        : "Business Model Canvas restored to default template."
    );
  };

  const renderBmcBlock = (blockKey, extraClass = "") => {
    const meta = content.sec3.blocks[blockKey];
    const items = bmc[blockKey] || [];
    const isAdding = editingBlock === blockKey;
    const isSelected = selectedBmcBlock === blockKey;

    return (
      <div
        className={`bmc-block ${extraClass} ${isSelected ? "bmc-selected" : ""}`}
        key={blockKey}
        onClick={() => setSelectedBmcBlock(blockKey)}
      >
        <div className="bmc-block-head">
          <div className="bmc-head-title-group">
            <span className="bmc-block-num">{meta.num}</span>
            <div>
              <h4>{meta.title}</h4>
              <span className="bmc-block-en">{meta.en}</span>
            </div>
          </div>
          <button
            type="button"
            className={`bmc-add-btn ${isAdding ? "active" : ""}`}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedBmcBlock(blockKey);
              setEditingBlock(isAdding ? null : blockKey);
              setNewItemText("");
            }}
            title={content.sec3.addTitle}
            aria-label={content.sec3.addTitle}
          >
            <Plus size={14} />
          </button>
        </div>

        <ul className="bmc-items">
          {items.length === 0 ? (
            <li className="bmc-empty-item">
              <span>{isRtl ? "موردی ثبت نشده — روی + کلیک کنید." : "No items — click + to add."}</span>
            </li>
          ) : (
            items.map((item, idx) => {
              const isItemEditing =
                editingItem?.blockKey === blockKey && editingItem?.index === idx;
              return (
                <li key={`${blockKey}-${idx}`}>
                  {isItemEditing ? (
                    <div
                      className="bmc-inline-edit"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <input
                        type="text"
                        value={editingItem.text}
                        onChange={(e) =>
                          setEditingItem((prev) => ({ ...prev, text: e.target.value }))
                        }
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            handleSaveEditItem();
                          } else if (e.key === "Escape") {
                            setEditingItem(null);
                          }
                        }}
                        autoFocus
                      />
                      <button
                        type="button"
                        className="bmc-inline-save"
                        onClick={handleSaveEditItem}
                        title={isRtl ? "ذخیره" : "Save"}
                      >
                        <Check size={13} />
                      </button>
                      <button
                        type="button"
                        className="bmc-inline-cancel"
                        onClick={() => setEditingItem(null)}
                        title={isRtl ? "انصراف" : "Cancel"}
                      >
                        <X size={13} />
                      </button>
                    </div>
                  ) : (
                    <>
                      <span className="bmc-item-text">{item}</span>
                      <div className="bmc-item-actions" onClick={(e) => e.stopPropagation()}>
                        <button
                          type="button"
                          className="bmc-edit-btn"
                          onClick={() => handleStartEditItem(blockKey, idx, item)}
                          title={isRtl ? "ویرایش مورد" : "Edit item"}
                          aria-label={isRtl ? "ویرایش مورد" : "Edit item"}
                        >
                          <Pencil size={12} />
                        </button>
                        <button
                          type="button"
                          className="bmc-delete-btn"
                          onClick={() => handleRemoveBmcItem(blockKey, idx)}
                          title={content.sec3.deleteTitle}
                          aria-label={content.sec3.deleteTitle}
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </>
                  )}
                </li>
              );
            })
          )}
        </ul>

        {isAdding && (
          <div className="bmc-add-input" onClick={(e) => e.stopPropagation()}>
            <input
              type="text"
              value={newItemText}
              onChange={(e) => setNewItemText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleAddBmcItem(blockKey);
                } else if (e.key === "Escape") {
                  setEditingBlock(null);
                  setNewItemText("");
                }
              }}
              placeholder={meta.placeholder}
              autoFocus
            />
            <button
              type="button"
              className="bmc-confirm-btn"
              onClick={() => handleAddBmcItem(blockKey)}
            >
              {content.sec3.addBtn}
            </button>
          </div>
        )}

        <div className="bmc-block-footer">
          <span>
            {formatNumber(items.length)} {content.sec3.itemsCountSuffix}
          </span>
          <span className="bmc-inspect-hint">
            {isRtl ? "کلیک برای تحلیل پیوندها" : "Click to inspect links"}
          </span>
        </div>
      </div>
    );
  };

  const selectedBmcMeta = content.sec3.blocks[selectedBmcBlock];
  const selectedBmcDeep = p2.bmcMeta[BMC_META_MAP[selectedBmcBlock]];

  return (
    <div className="business-case-page">
      {/* Top Academic Banner */}
      <section className="academic-hero-header">
        <div className="container">
          <div className="academic-badge-strip">
            <span className="academic-tag">
              <Briefcase size={14} />
              <span>{t("academicHeader")}</span>
            </span>
            <span className="academic-divider">•</span>
            <span className="academic-student">
              <GraduationCap size={15} />
              <span>{t("academicAuthor")}</span>
            </span>
          </div>

          <h1 className="academic-title">{t("businessCaseTitle")}</h1>
          <p className="academic-subtitle">{t("businessCaseSubtitle")}</p>

          <div className="academic-cta-row">
            <button
              type="button"
              className="chic-btn chic-btn-primary"
              onClick={() => setIsScenarioModalOpen(true)}
            >
              <Play size={16} />
              <span>{content.ctaScenarios}</span>
            </button>
            <button
              type="button"
              className="chic-btn chic-btn-ghost"
              onClick={() => jumpToTab("bmc")}
            >
              <Layers size={16} />
              <span>{content.ctaBmc}</span>
            </button>
            <button
              type="button"
              className="chic-btn chic-btn-ghost"
              onClick={() => jumpToTab("economics")}
            >
              <Calculator size={16} />
              <span>
                {isRtl ? "ماشین‌حساب منافع اقتصادی" : "Economic Calculator"}
              </span>
            </button>
            <button
              type="button"
              className="chic-btn chic-btn-ghost"
              onClick={() => jumpToTab("intermediary")}
            >
              <GitBranch size={16} />
              <span>
                {isRtl ? "دیاگرام داده و نقدینگی" : "Data & Cash Flows"}
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* 10 Navigation Tabs */}
      <nav className="case-tabs-nav-bar" aria-label={content.tabsAriaLabel}>
        <div className="container tabs-scroll-wrapper">
          {enhancedTabs.map((tab) => {
            const IconComponent = TAB_ICONS[tab.id] || Target;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                className={`case-tab-btn ${isActive ? "active" : ""}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <span className="tab-num">{tab.num}</span>
                <IconComponent size={15} className="tab-icon" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Tab Content Area */}
      <div className="container case-content-container" ref={contentSectionRef}>
        {/* ============================================================
            TAB 1: Problem Discovery & Idea Maturity
        ============================================================ */}
        {activeTab === "discovery" && (
          <section className="case-tab-content">
            <div className="case-section-intro">
              <span className="case-eyebrow">{content.sec1.eyebrow}</span>
              <h2>{content.sec1.title}</h2>
              <p>{content.sec1.subtitle}</p>
            </div>

            <div className="case-cards-grid">
              <article className="case-card">
                <div className="case-card-head">
                  <span className="case-card-icon tone-orange">
                    <Target size={19} />
                  </span>
                  <h3>{content.sec1.problemCardTitle}</h3>
                </div>
                <p className="case-card-lead">{content.sec1.problemCardLead}</p>

                <div className="friction-list">
                  {content.sec1.frictions.map((fr, idx) => (
                    <div className="friction-row" key={idx}>
                      <span className="friction-dot" />
                      <div>
                        <strong>{fr.title}</strong>
                        <p>{fr.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </article>

              <article className="case-card">
                <div className="case-card-head">
                  <span className="case-card-icon tone-green">
                    <CheckCircle2 size={19} />
                  </span>
                  <h3>{content.sec1.maturityCardTitle}</h3>
                </div>

                <div className="table-responsive">
                  <table className="case-table">
                    <thead>
                      <tr>
                        {content.sec1.tableHeaders.map((h, i) => (
                          <th key={i}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {content.sec1.hypotheses.map((row, idx) => (
                        <tr key={idx}>
                          <td className="td-strong">{row.topic}</td>
                          <td>{row.hypothesis}</td>
                          <td>{row.evidence}</td>
                          <td>
                            <span
                              className={`status-indicator-text ${
                                row.status === "success" ? "verified" : "testing"
                              }`}
                            >
                              {row.status === "success" ? (
                                <CheckCircle2 size={14} />
                              ) : (
                                <Clock size={14} />
                              )}
                              <span>{row.statusLabel}</span>
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </article>
            </div>

            {/* 8 Golden Course Questions Evaluation */}
            <div className="case-card full-width golden-section-card">
              <div className="golden-section-head">
                <div>
                  <h3>{content.sec1.goldenTitle}</h3>
                </div>
                <span className="golden-score-chip">
                  <Award size={16} />
                  <span>8 / 8</span>
                </span>
              </div>

              <div className="golden-questions-grid">
                {content.sec1.goldenQuestions.map((item) => (
                  <div className="question-box" key={item.num}>
                    <div className="question-num-row">
                      <span className="question-num">{item.num}</span>
                      <strong>{item.q}</strong>
                    </div>
                    <p>{item.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ============================================================
            TAB 2: Value Proposition Formulation & Use vs Exchange Value
        ============================================================ */}
        {activeTab === "value" && (
          <section className="case-tab-content">
            <div className="case-section-intro">
              <span className="case-eyebrow">{content.sec2.eyebrow}</span>
              <h2>{p2.valuePropositions.sectionTitle}</h2>
              <p>{content.sec2.subtitle}</p>
            </div>

            {/* Formula Banner */}
            <div className="p2-callout-banner">
              <Sparkles size={18} />
              <span>{p2.valuePropositions.formulaBanner}</span>
            </div>

            {/* Formal Value Proposition Cards for Gym Admin, Trainer, Member */}
            <div className="p2-vp-stack">
              {p2.valuePropositions.segments.map((seg) => (
                <article className="case-card p2-vp-card" key={seg.id}>
                  <div className="p2-vp-head">
                    <h3>{seg.roleTitle}</h3>
                    <span className="p2-role-badge">{seg.badge}</span>
                  </div>

                  <blockquote className="p2-vp-formula">{seg.formula}</blockquote>

                  <div className="p2-six-q-grid">
                    {seg.sixQuestions.map((item, idx) => (
                      <div className="p2-six-q-box" key={idx}>
                        <strong>{item.q}</strong>
                        <p>{item.a}</p>
                      </div>
                    ))}
                  </div>

                  <div className="p2-fbe-wrap">
                    <h4>{p2.valuePropositions.featureVsBenefitTitle}</h4>
                    <div className="table-responsive">
                      <table className="case-table">
                        <thead>
                          <tr>
                            <th>{isRtl ? "ویژگی فنی (Feature)" : "Feature"}</th>
                            <th>{isRtl ? "منفعت واقعی (Benefit)" : "Benefit"}</th>
                            <th>{isRtl ? "تجربه کاربر (Experience)" : "Experience"}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {seg.fbeTable.map((row, idx) => (
                            <tr key={idx}>
                              <td className="td-strong">{row.feature}</td>
                              <td>{row.benefit}</td>
                              <td>{row.experience}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="p2-info-note">
              <Info size={16} />
              <span>{p2.valuePropositions.featureVsBenefitNote}</span>
            </div>

            {/* 2. Use Value vs Exchange Value */}
            <div className="p2-block-divider" />
            <div className="case-section-intro">
              <span className="case-eyebrow">
                {isRtl ? "الزام ۲ فاز دوم" : "Phase 2 Requirement #2"}
              </span>
              <h2>{p2.useVsExchange.sectionTitle}</h2>
            </div>

            <div className="p2-def-grid">
              {p2.useVsExchange.definitions.map((def, i) => (
                <div className="case-card p2-def-card" key={i}>
                  <h3>{def.term}</h3>
                  <p>{def.desc}</p>
                </div>
              ))}
            </div>

            <div className="p2-callout-banner tone-green">
              <CheckCircle2 size={18} />
              <span>{p2.useVsExchange.ruleBox}</span>
            </div>

            <div className="p2-use-exchange-grid">
              {p2.useVsExchange.actors.map((actor) => (
                <article className="case-card p2-ue-card" key={actor.id}>
                  <h3>{actor.name}</h3>
                  <dl className="p2-ue-list">
                    <div>
                      <dt>{isRtl ? "ارزش کاربردی (Use Value)" : "Use Value"}</dt>
                      <dd>{actor.useValue}</dd>
                    </div>
                    <div>
                      <dt>{isRtl ? "ارزش مبادله‌ای (Exchange Value)" : "Exchange Value"}</dt>
                      <dd>{actor.exchangeValue}</dd>
                    </div>
                    <div>
                      <dt>{isRtl ? "هزینه مالی" : "Financial Cost"}</dt>
                      <dd>{actor.financialCost}</dd>
                    </div>
                    <div>
                      <dt>{isRtl ? "هزینه زمانی" : "Time Cost"}</dt>
                      <dd>{actor.timeCost}</dd>
                    </div>
                    <div>
                      <dt>{isRtl ? "منفعت عملیاتی" : "Operational Benefit"}</dt>
                      <dd>{actor.operationalBenefit}</dd>
                    </div>
                    <div>
                      <dt>{isRtl ? "کاهش اصطکاک مبادله" : "Friction Reduction"}</dt>
                      <dd>{actor.frictionReduction}</dd>
                    </div>
                    <div>
                      <dt>{isRtl ? "توجیه منطقی پرداخت" : "Rational Willingness to Pay"}</dt>
                      <dd>{actor.willingnessToPay}</dd>
                    </div>
                    <div className="p2-ue-assumption">
                      <dt>{isRtl ? "محدودیت‌ها و فرضیات (صادقانه)" : "Limitations & Assumptions"}</dt>
                      <dd>{actor.assumptions}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>

            {/* Preserved Multi-Sided Stakeholder Summary */}
            <div className="p2-block-divider" />
            <div className="value-stakeholders-grid">
              {content.sec2.stakeholders.map((st) => {
                const Icon =
                  st.id === "member"
                    ? Users
                    : st.id === "trainer"
                    ? Briefcase
                    : ShieldCheck;

                return (
                  <article
                    className={`stakeholder-card tone-${st.color}`}
                    key={st.id}
                  >
                    <div className="stakeholder-card-top">
                      <div className={`card-top-icon bg-${st.color}`}>
                        <Icon size={22} />
                      </div>
                      <div className="stakeholder-title-wrap">
                        <span className="stakeholder-en">{st.enRole}</span>
                        <h3>{st.role}</h3>
                      </div>
                    </div>

                    <ul className="value-list">
                      {st.items.map((item, idx) => (
                        <li key={idx}>
                          <span className="value-check">
                            <Check size={14} />
                          </span>
                          <div>
                            <strong>{item.label} </strong>
                            <span>{item.text}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* ============================================================
            TAB 3: Value-Creating Intermediary Role + Interactive Flows
        ============================================================ */}
        {activeTab === "intermediary" && (
          <section className="case-tab-content">
            <div className="case-section-intro">
              <span className="case-eyebrow">
                {isRtl ? "الزام ۳ فاز دوم + مزیت تکمیلی ۳" : "Phase 2 Requirement #3 + Bonus #3"}
              </span>
              <h2>{p2.intermediary.sectionTitle}</h2>
              <p>{p2.intermediary.intro}</p>
            </div>

            {/* 4 Functions of Value-Creating Intermediaries */}
            <div className="p2-functions-stack">
              {p2.intermediary.fourFunctions.map((fn) => (
                <article className="case-card p2-func-card" key={fn.id}>
                  <h3>{fn.title}</h3>
                  <p className="p2-func-concept">{fn.concept}</p>

                  {fn.beforeSteps && (
                    <div className="p2-before-after-grid">
                      <div className="p2-ba-box before">
                        <h4>{fn.beforeTitle}</h4>
                        <ul>
                          {fn.beforeSteps.map((s, i) => (
                            <li key={i}>{s}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="p2-ba-box after">
                        <h4>{fn.afterTitle}</h4>
                        <ul>
                          {fn.afterSteps.map((s, i) => (
                            <li key={i}>{s}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  {fn.digitalVsHuman && (
                    <div className="p2-info-note">
                      <TrendingUp size={16} />
                      <span>{fn.digitalVsHuman}</span>
                    </div>
                  )}

                  {fn.roles && (
                    <div className="p2-spec-grid">
                      {fn.roles.map((r, i) => (
                        <div className="p2-spec-box" key={i}>
                          <strong>{r.role}</strong>
                          <p>{r.focus}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {fn.examples && (
                    <ul className="p2-check-list">
                      {fn.examples.map((ex, i) => (
                        <li key={i}>
                          <CheckCircle2 size={15} />
                          <span>{ex}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>

            {/* Value-Creating Intermediary vs Non-Productive Broker */}
            <div className="case-card full-width" style={{ marginTop: 22 }}>
              <h3 style={{ marginBottom: 14 }}>{p2.intermediary.intermediaryVsBroker.title}</h3>
              <div className="table-responsive">
                <table className="case-table">
                  <thead>
                    <tr>
                      {p2.intermediary.intermediaryVsBroker.headers.map((h, i) => (
                        <th key={i} className={i === 2 ? "col-fitland" : ""}>
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {p2.intermediary.intermediaryVsBroker.rows.map((row, idx) => (
                      <tr key={idx}>
                        <td className="td-strong">{row[0]}</td>
                        <td>{row[1]}</td>
                        <td className="col-fitland td-fitland">{row[2]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Ethical Anti-Disintermediation Strategy */}
            <div className="case-card full-width" style={{ marginTop: 22 }}>
              <h3>{p2.intermediary.antiDisintermediation.title}</h3>
              <p className="text-muted" style={{ marginTop: 8, marginBottom: 16 }}>
                {p2.intermediary.antiDisintermediation.principle}
              </p>
              <div className="p2-anti-grid">
                {p2.intermediary.antiDisintermediation.mechanisms.map((m, idx) => (
                  <div className="p2-anti-card" key={idx}>
                    <strong>{m.title}</strong>
                    <p>{m.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bonus 3: Interactive Data Flow & Cash Flow Diagrams */}
            <div className="p2-block-divider" />
            <InteractiveFlowDiagrams />
          </section>
        )}

        {/* ============================================================
            TAB 4: Interactive Business Model Canvas (BMC)
        ============================================================ */}
        {activeTab === "bmc" && (
          <section className="case-tab-content" id="bmc-section">
            <div className="case-section-intro flex-between">
              <div>
                <span className="case-eyebrow">{content.sec3.eyebrow}</span>
                <h2>{content.sec3.title}</h2>
                <p>
                  {isRtl
                    ? "روی هر یک از ۹ بخش بوم کلیک کنید تا تحلیل ارتباط آن با سایر اجزا را ببینید؛ همچنین می‌توانید موارد را اضافه، ویرایش یا حذف کنید (ذخیره خودکار در LocalStorage)."
                    : "Click any of the 9 BMC blocks to inspect its interconnections; add, edit, or delete items with automatic LocalStorage persistence."}
                </p>
              </div>
              <div className="bmc-header-actions">
                <span className="bmc-saved-hint">
                  <CheckCircle2 size={14} />
                  <span>{content.sec3.savedHint}</span>
                </span>
                <button
                  type="button"
                  className="chic-btn chic-btn-ghost btn-sm"
                  onClick={() => setConfirmResetOpen(true)}
                >
                  <RotateCcw size={15} />
                  <span>{content.sec3.resetBtn}</span>
                </button>
              </div>
            </div>

            {/* In-page Confirmation before Reset (No window.confirm!) */}
            {confirmResetOpen && (
              <div className="p2-confirm-bar">
                <div className="p2-confirm-text">
                  <AlertTriangle size={18} />
                  <span>
                    {isRtl
                      ? "آیا از بازنشانی کل بوم مدل کسب‌وکار به نسخه پیش‌فرض مطمئن هستید؟ تغییرات سفارشی شما جایگزین می‌شوند."
                      : "Are you sure you want to reset the Business Model Canvas to defaults? Your custom edits will be replaced."}
                  </span>
                </div>
                <div className="p2-confirm-actions">
                  <button
                    type="button"
                    className="btn btn-sm btn-primary"
                    onClick={handleConfirmResetBMC}
                  >
                    {isRtl ? "بله، بازنشانی شود" : "Yes, Reset BMC"}
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline"
                    onClick={() => setConfirmResetOpen(false)}
                  >
                    {isRtl ? "انصراف" : "Cancel"}
                  </button>
                </div>
              </div>
            )}

            {bmcFeedback && (
              <div className="p2-toast-inline">
                <CheckCircle2 size={16} />
                <span>{bmcFeedback}</span>
              </div>
            )}

            {/* Selected BMC Block Inspector */}
            {selectedBmcMeta && selectedBmcDeep && (
              <div className="p2-bmc-inspector">
                <div className="p2-bmc-inspector-head">
                  <div>
                    <span className="p2-inspector-tag">
                      {isRtl ? `بخش انتخاب‌شده (#${selectedBmcMeta.num})` : `Selected Block (#${selectedBmcMeta.num})`}
                    </span>
                    <h3>
                      {selectedBmcMeta.title} <small>({selectedBmcMeta.en})</small>
                    </h3>
                  </div>
                  <span className="p2-bmc-count-pill">
                    {formatNumber((bmc[selectedBmcBlock] || []).length)} {content.sec3.itemsCountSuffix}
                  </span>
                </div>
                <p className="p2-bmc-inspector-desc">{selectedBmcDeep.desc}</p>
                <div className="p2-bmc-links-row">
                  <span className="p2-bmc-links-label">
                    <Link2 size={14} />
                    {isRtl ? "پیوند با سایر بخش‌های بوم:" : "Connected BMC Blocks:"}
                  </span>
                  <div className="p2-bmc-link-tags">
                    {selectedBmcDeep.links.map((lnk, idx) => (
                      <span className="p2-bmc-link-tag" key={idx}>
                        {lnk}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="bmc-canvas-shell">
              <div className="bmc-grid">
                {renderBmcBlock("keyPartnerships", "bmc-tall")}

                <div className="bmc-block-column">
                  {renderBmcBlock("keyActivities")}
                  {renderBmcBlock("keyResources")}
                </div>

                {renderBmcBlock("valuePropositions", "bmc-tall bmc-featured")}

                <div className="bmc-block-column">
                  {renderBmcBlock("customerRelationships")}
                  {renderBmcBlock("channels")}
                </div>

                {renderBmcBlock("customerSegments", "bmc-tall")}
              </div>

              <div className="bmc-bottom-row">
                {renderBmcBlock("costStructure", "bmc-bottom-block")}
                {renderBmcBlock("revenueStreams", "bmc-bottom-block bmc-revenue")}
              </div>
            </div>
          </section>
        )}

        {/* ============================================================
            TAB 5: Verified Competitor Analysis Matrix (15 Uniform Criteria)
        ============================================================ */}
        {activeTab === "competitors" && (
          <section className="case-tab-content">
            <div className="case-section-intro">
              <span className="case-eyebrow">{content.sec4.eyebrow}</span>
              <h2>{p2.competitorMatrix.sectionTitle}</h2>
              <p>{p2.competitorMatrix.methodologyNote}</p>
            </div>

            {/* Verified 15-Criteria Comparison Table */}
            <div className="case-card full-width">
              <div className="table-responsive">
                <table className="case-table competitor-table competitor-table-wide">
                  <thead>
                    <tr>
                      <th>{isRtl ? "معیار مقایسه (۱۵ معیار یکسان)" : "Evaluation Criterion (15 Uniform Criteria)"}</th>
                      {p2.competitorMatrix.competitors.map((comp) => (
                        <th
                          key={comp.id}
                          className={comp.id === "fitland" ? "col-fitland" : ""}
                        >
                          <div className="p2-comp-th">
                            <span>{comp.name}</span>
                            <small>{comp.category}</small>
                            {comp.url && (
                              <a
                                href={comp.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p2-comp-link"
                              >
                                <ExternalLink size={11} />
                                <span>{comp.url.replace("https://", "").replace("www.", "")}</span>
                              </a>
                            )}
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {p2.competitorMatrix.criteria.map((row, idx) => (
                      <tr key={idx}>
                        <td className="td-strong">{row.label}</td>
                        {p2.competitorMatrix.competitors.map((comp) => {
                          const val = row.values[comp.id];
                          const isUnverified =
                            val.includes("نامشخص") || val.includes("Unverified");
                          const isFitland = comp.id === "fitland";
                          return (
                            <td
                              key={comp.id}
                              className={isFitland ? "col-fitland td-fitland" : ""}
                            >
                              {isUnverified ? (
                                <span className="badge-research">{val}</span>
                              ) : (
                                val
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Verified Competitor Summary Cards with Official Links */}
            <div className="p2-comp-cards-grid">
              {p2.competitorMatrix.competitors.map((comp) => (
                <article
                  key={comp.id}
                  className={`case-card p2-comp-card ${
                    comp.id === "fitland" ? "highlight" : ""
                  }`}
                >
                  <div className="p2-comp-card-head">
                    <h4>{comp.name}</h4>
                    <span className="p2-role-badge">{comp.category}</span>
                  </div>
                  <p>{comp.summary}</p>
                  {comp.url && (
                    <a
                      href={comp.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p2-official-site-btn"
                    >
                      <ExternalLink size={13} />
                      <span>{isRtl ? "مشاهده وب‌سایت رسمی" : "Visit Official Website"}</span>
                    </a>
                  )}
                </article>
              ))}
            </div>

            {/* Strategic Differentiation Summary (Strictly MVP-grounded) */}
            <div className="case-card full-width p2-diff-card">
              <h3>{p2.competitorMatrix.differentiationSummary.title}</h3>
              <ul className="p2-check-list">
                {p2.competitorMatrix.differentiationSummary.points.map((pt, i) => (
                  <li key={i}>
                    <CheckCircle2 size={16} />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Preserved Exercise Library Strategic Roadmap Callout */}
            <div className="exercise-library-callout">
              <div className="exercise-library-head">
                <span className="exercise-library-badge">
                  <Sparkles size={14} />
                  <span>{content.sec4.exerciseLibraryCallout.badge}</span>
                </span>
                <h3>{content.sec4.exerciseLibraryCallout.title}</h3>
                <p>{content.sec4.exerciseLibraryCallout.desc}</p>
              </div>
              <ul className="exercise-library-list">
                {content.sec4.exerciseLibraryCallout.highlights.map((item, idx) => (
                  <li key={idx}>
                    <span className="value-check">
                      <Check size={14} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* ============================================================
            TAB 6: Personas & Customer Journey Map
        ============================================================ */}
        {activeTab === "personas" && (
          <section className="case-tab-content">
            <div className="case-section-intro">
              <span className="case-eyebrow">{content.sec5.eyebrow}</span>
              <h2>{content.sec5.title}</h2>
              <p>{content.sec5.subtitle}</p>
            </div>

            <div className="personas-grid">
              {content.sec5.personas.map((p, idx) => (
                <article className="persona-card" key={idx}>
                  <div className="persona-header">
                    <div
                      className={`persona-avatar ${
                        p.avatarTone === "blue" ? "bg-blue" : "bg-orange"
                      }`}
                    >
                      {p.initial}
                    </div>
                    <div>
                      <h3>{p.name}</h3>
                      <span>{p.role}</span>
                    </div>
                  </div>
                  <div className="persona-body">
                    <div className="persona-section">
                      <strong>{content.sec5.labels.goals}</strong>
                      <p>{p.goals}</p>
                    </div>
                    <div className="persona-section">
                      <strong>{content.sec5.labels.pains}</strong>
                      <p>{p.pains}</p>
                    </div>
                    <div className="persona-section highlight">
                      <strong>{content.sec5.labels.digital}</strong>
                      <p>{p.digital}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="case-card full-width">
              <h3 className="journey-block-title">{content.sec5.journeyTitle}</h3>
              <div className="journey-steps-grid">
                {content.sec5.journeySteps.map((item, idx) => (
                  <div className="journey-box" key={idx}>
                    <span className="step-num">{item.step}</span>
                    <div className="journey-detail">
                      <small>{content.sec5.journeyLabels.action}</small>
                      <strong>{item.action}</strong>
                    </div>
                    <div className="journey-detail">
                      <small>{content.sec5.journeyLabels.feeling}</small>
                      <p>{item.feeling}</p>
                    </div>
                    <div className="journey-detail goal">
                      <small>{content.sec5.journeyLabels.touchpoint}</small>
                      <p>{item.touchpoint}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ============================================================
            TAB 7: Digital Marketing & AIDA Funnel
        ============================================================ */}
        {activeTab === "marketing" && (
          <section className="case-tab-content">
            <div className="case-section-intro">
              <span className="case-eyebrow">{content.sec6.eyebrow}</span>
              <h2>{content.sec6.title}</h2>
              <p>{content.sec6.subtitle}</p>
            </div>

            <div className="aida-funnel-grid">
              {content.sec6.stages.map((stage, idx) => (
                <article className={`aida-step aida-${stage.tone}`} key={idx}>
                  <div className="aida-head">
                    <span className="aida-letter">{stage.letter}</span>
                    <div>
                      <h3>{stage.title}</h3>
                      <span className="aida-kpi">{stage.sub}</span>
                    </div>
                  </div>
                  <ul className="aida-list">
                    {stage.items.map((it, i) => (
                      <li key={i}>
                        <Check size={14} className="aida-check" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* ============================================================
            TAB 8: Revenue Architecture + Economic Benefits Calculator
        ============================================================ */}
        {activeTab === "economics" && (
          <section className="case-tab-content">
            <div className="case-section-intro">
              <span className="case-eyebrow">
                {isRtl ? "الزام ۵ فاز دوم + مزیت تکمیلی ۲" : "Phase 2 Requirement #5 + Bonus #2"}
              </span>
              <h2>{p2.revenueArchitecture.sectionTitle}</h2>
              <p>{p2.revenueArchitecture.disclaimer}</p>
            </div>

            {/* 6 Revenue Stream Cards */}
            <div className="p2-rev-grid">
              {p2.revenueArchitecture.models.map((m) => (
                <article
                  key={m.id}
                  className={`case-card p2-rev-card priority-${m.priorityLevel}`}
                >
                  <div className="p2-rev-head">
                    <h3>{m.name}</h3>
                    <span className={`p2-priority-badge level-${m.priorityLevel}`}>
                      {m.priority}
                    </span>
                  </div>
                  <dl className="p2-ue-list compact">
                    <div>
                      <dt>{isRtl ? "تعریف" : "Definition"}</dt>
                      <dd>{m.definition}</dd>
                    </div>
                    <div>
                      <dt>{isRtl ? "سازوکار اجرا" : "Mechanism"}</dt>
                      <dd>{m.mechanism}</dd>
                    </div>
                    <div>
                      <dt>{isRtl ? "پرداخت‌کننده" : "Payer"}</dt>
                      <dd>{m.payer}</dd>
                    </div>
                    <div>
                      <dt>{isRtl ? "مزایا" : "Pros"}</dt>
                      <dd>{m.pros}</dd>
                    </div>
                    <div>
                      <dt>{isRtl ? "هزینه‌های عملیاتی" : "Operating Costs"}</dt>
                      <dd>{m.costs}</dd>
                    </div>
                    <div>
                      <dt>{isRtl ? "ریسک‌ها" : "Risks"}</dt>
                      <dd>{m.risks}</dd>
                    </div>
                    <div className="p2-rev-fit">
                      <dt>{isRtl ? "تناسب با FitLand" : "Fit with FitLand"}</dt>
                      <dd>{m.fit}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>

            {/* Revenue Comparison Summary Table */}
            <div className="case-card full-width" style={{ marginTop: 22 }}>
              <h3 style={{ marginBottom: 14 }}>
                {isRtl
                  ? "جدول مقایسه و اولویت‌بندی ۶ مدل درآمدی در FitLand"
                  : "Comparison & Prioritization of 6 Revenue Models for FitLand"}
              </h3>
              <div className="table-responsive">
                <table className="case-table">
                  <thead>
                    <tr>
                      {p2.revenueArchitecture.comparisonHeaders.map((h, i) => (
                        <th key={i}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {p2.revenueArchitecture.comparisonRows.map((row, idx) => (
                      <tr key={idx}>
                        <td className="td-strong">{row[0]}</td>
                        <td>{row[1]}</td>
                        <td>{row[2]}</td>
                        <td>{row[3]}</td>
                        <td className={idx === 0 ? "td-fitland" : ""}>{row[4]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Bonus 2: Online Economic Benefits Calculator (Traditional vs Digital + Recharts) */}
            <div className="p2-block-divider" />
            <EconomicBenefitsCalculator />

            {/* Preserved Hypothetical SaaS Unit Economics Simulator */}
            <div className="p2-block-divider" />
            <div className="case-section-intro">
              <span className="p2-hypothetical-badge">
                <AlertTriangle size={14} />
                {isRtl
                  ? "شبیه‌ساز مکمل فرضی (Hypothetical SaaS Unit Economics)"
                  : "Supplementary Hypothetical Simulator (SaaS Unit Economics)"}
              </span>
              <h2>{content.sec7.title}</h2>
              <p>{content.sec7.subtitle}</p>
            </div>

            <div className="economics-wrapper-grid">
              <div className="economics-controls-card">
                <h3>{content.sec7.controlsTitle}</h3>
                <p className="econ-sub">{content.sec7.controlsSub}</p>

                <div className="econ-slider-group">
                  <div className="slider-label-row">
                    <span>{content.sec7.sliders.users}</span>
                    <strong>
                      {formatNumber(calcActiveUsers)}{" "}
                      {content.sec7.sliders.usersUnit}
                    </strong>
                  </div>
                  <input
                    type="range"
                    min="100"
                    max="10000"
                    step="100"
                    value={calcActiveUsers}
                    onChange={(e) => setCalcActiveUsers(Number(e.target.value))}
                    className="calc-range-input"
                  />
                </div>

                <div className="econ-slider-group">
                  <div className="slider-label-row">
                    <span>{content.sec7.sliders.subPrice}</span>
                    <strong>{formatCurrency(calcMonthlySubPrice)}</strong>
                  </div>
                  <input
                    type="range"
                    min="500000"
                    max="3000000"
                    step="50000"
                    value={calcMonthlySubPrice}
                    onChange={(e) =>
                      setCalcMonthlySubPrice(Number(e.target.value))
                    }
                    className="calc-range-input"
                  />
                </div>

                <div className="econ-slider-group">
                  <div className="slider-label-row">
                    <span>{content.sec7.sliders.churn}</span>
                    <strong>{formatNumber(calcChurnRate)}%</strong>
                  </div>
                  <input
                    type="range"
                    min="1.0"
                    max="15.0"
                    step="0.5"
                    value={calcChurnRate}
                    onChange={(e) => setCalcChurnRate(Number(e.target.value))}
                    className="calc-range-input"
                  />
                  <small className="help-sub">
                    {content.sec7.sliders.churnHelp}
                  </small>
                </div>

                <div className="econ-slider-group">
                  <div className="slider-label-row">
                    <span>{content.sec7.sliders.cac}</span>
                    <strong>{formatCurrency(calcCac)}</strong>
                  </div>
                  <input
                    type="range"
                    min="100000"
                    max="1500000"
                    step="50000"
                    value={calcCac}
                    onChange={(e) => setCalcCac(Number(e.target.value))}
                    className="calc-range-input"
                  />
                </div>
              </div>

              <div className="economics-results-card">
                <h3>
                  {content.sec7.resultsTitle}{" "}
                  <small className="text-muted">({isRtl ? "فرضی" : "Hypothetical"})</small>
                </h3>

                <div className="econ-metrics-grid">
                  <div className="econ-tile">
                    <span>{content.sec7.metrics.arpu}</span>
                    <strong>{formatCurrency(economics.arpu)}</strong>
                    <small>{isRtl ? "بر مبنای اشتراک فرضی" : "Based on hypothetical plan"}</small>
                  </div>

                  <div className="econ-tile">
                    <span>{content.sec7.metrics.lifespan}</span>
                    <strong>
                      {formatNumber(economics.averageLifespanMonths)}{" "}
                      {content.sec7.metrics.monthsUnit}
                    </strong>
                    <small>{content.sec7.metrics.lifespanSub}</small>
                  </div>

                  <div className="econ-tile">
                    <span>{content.sec7.metrics.ltv}</span>
                    <strong>{formatCurrency(economics.ltv)}</strong>
                    <small>{content.sec7.metrics.ltvSub}</small>
                  </div>

                  <div
                    className={`econ-tile highlight ${
                      economics.healthyRatio ? "good" : "warn"
                    }`}
                  >
                    <span>{content.sec7.metrics.ratio}</span>
                    <strong>{economics.ltvCacRatio}x</strong>
                    <small>{content.sec7.metrics.ratioSub}</small>
                  </div>
                </div>

                <div className="financial-totals-banner">
                  <div className="total-col">
                    <span>{content.sec7.banner.mrr}</span>
                    <strong>
                      {formatCurrency(economics.monthlyGrossRevenue)}
                    </strong>
                  </div>
                  <div className="total-col">
                    <span>{content.sec7.banner.arr}</span>
                    <strong>{formatCurrency(economics.annualRunRate)}</strong>
                  </div>
                  <div className="total-col">
                    <span>{content.sec7.banner.payback}</span>
                    <strong>
                      {formatNumber(economics.paybackPeriodMonths)}{" "}
                      {content.sec7.metrics.monthsUnit}
                    </strong>
                  </div>
                </div>

                <div className="methodology-note methodology-note-row">
                  <CheckCircle2 size={17} className="methodology-icon" />
                  <p>
                    <strong>{content.sec7.conclusionTitle} </strong>
                    {content.sec7.conclusionBody(economics.ltvCacRatio)}
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ============================================================
            TAB 9: Security, Privacy & Academic Disclosure
        ============================================================ */}
        {activeTab === "security" && (
          <section className="case-tab-content">
            <div className="case-section-intro">
              <span className="case-eyebrow">{content.sec8.eyebrow}</span>
              <h2>{content.sec8.title}</h2>
              <p>{content.sec8.subtitle}</p>
            </div>

            <div className="case-cards-grid">
              <article className="case-card">
                <div className="case-card-head">
                  <span className="case-card-icon tone-blue">
                    <Lock size={19} />
                  </span>
                  <h3>{content.sec8.rbacTitle}</h3>
                </div>
                <div className="friction-list">
                  {content.sec8.rbacItems.map((item, idx) => (
                    <div className="friction-row" key={idx}>
                      <span className="friction-dot dot-blue" />
                      <div>
                        <strong>{item.role}</strong>
                        <p>{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </article>

              <article className="case-card">
                <div className="case-card-head">
                  <span className="case-card-icon tone-orange">
                    <ShieldCheck size={19} />
                  </span>
                  <h3>{content.sec8.disclosureTitle}</h3>
                </div>
                <div className="disclosure-box">
                  <AlertTriangle size={20} className="shrink-0" />
                  <div>
                    <strong className="disclosure-heading">
                      {content.sec8.disclosureHeading}
                    </strong>
                    <p>{content.sec8.disclosureBody}</p>
                  </div>
                </div>
              </article>
            </div>
          </section>
        )}

        {/* ============================================================
            TAB 10: Product Strategic Roadmap
        ============================================================ */}
        {activeTab === "roadmap" && (
          <section className="case-tab-content">
            <div className="case-section-intro">
              <span className="case-eyebrow">{content.sec9.eyebrow}</span>
              <h2>{content.sec9.title}</h2>
              <p>{content.sec9.subtitle}</p>
            </div>

            <div className="roadmap-timeline">
              {content.sec9.phases.map((phase, idx) => (
                <article
                  className={`roadmap-card status-${phase.statusClass}`}
                  key={idx}
                >
                  <div className="roadmap-head">
                    <h3 className="phase-title">{phase.phase}</h3>
                    <span className={`phase-badge ${phase.statusClass}`}>
                      {phase.status}
                    </span>
                  </div>
                  <ul className="phase-items">
                    {phase.items.map((item, i) => (
                      <li key={i}>
                        <CheckCircle2 size={15} className="phase-check-icon" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Interactive Live Scenario Runner Modal */}
      <ScenarioRunnerModal
        isOpen={isScenarioModalOpen}
        onClose={() => setIsScenarioModalOpen(false)}
      />
    </div>
  );
}
