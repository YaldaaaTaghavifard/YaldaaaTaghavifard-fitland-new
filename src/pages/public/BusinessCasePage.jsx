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
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { dataService } from "../../services/dataService";
import { businessCaseContent } from "../../translations/businessCaseContent";
import ScenarioRunnerModal from "../../components/common/ScenarioRunnerModal";

const TAB_ICONS = {
  discovery: Target,
  value: Sparkles,
  bmc: Layers,
  competitors: TrendingUp,
  personas: Users,
  marketing: Briefcase,
  economics: Calculator,
  security: ShieldCheck,
  roadmap: MapPin,
};

export default function BusinessCasePage() {
  const { t, language, formatCurrency, formatNumber } = useLanguage();
  const content = businessCaseContent[language] || businessCaseContent.fa;
  const contentSectionRef = useRef(null);

  const [activeTab, setActiveTab] = useState("discovery");
  const [isScenarioModalOpen, setIsScenarioModalOpen] = useState(false);

  // Editable BMC state synced with active language
  const [bmc, setBmc] = useState(() => dataService.getBMC(language));
  const [editingBlock, setEditingBlock] = useState(null);
  const [newItemText, setNewItemText] = useState("");

  useEffect(() => {
    setBmc(dataService.getBMC(language));
    setEditingBlock(null);
    setNewItemText("");
  }, [language]);

  // Interactive Economics Calculator State
  const [calcActiveUsers, setCalcActiveUsers] = useState(1200);
  const [calcMonthlySubPrice, setCalcMonthlySubPrice] = useState(1200000);
  const [calcChurnRate, setCalcChurnRate] = useState(4.0);
  const [calcCac, setCalcCac] = useState(450000);

  const economics = useMemo(() => {
    const commissionRevenuePerUser = 25000 * 3; // 75,000 تومان کارمزد میانگین کلاس‌ها
    const arpu = calcMonthlySubPrice + commissionRevenuePerUser;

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

  const handleJumpToBmc = () => {
    setActiveTab("bmc");
    setTimeout(() => {
      contentSectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 60);
  };

  const handleAddBmcItem = (blockKey) => {
    if (!newItemText.trim()) return;
    const updated = {
      ...bmc,
      [blockKey]: [...(bmc[blockKey] || []), newItemText.trim()],
    };
    setBmc(updated);
    dataService.updateBMC(updated, language);
    setNewItemText("");
    setEditingBlock(null);
  };

  const handleRemoveBmcItem = (blockKey, index) => {
    const updated = {
      ...bmc,
      [blockKey]: (bmc[blockKey] || []).filter((_, i) => i !== index),
    };
    setBmc(updated);
    dataService.updateBMC(updated, language);
  };

  const handleResetBMC = () => {
    const resetData = dataService.resetBMC(language);
    setBmc(resetData);
    setEditingBlock(null);
    setNewItemText("");
  };

  const renderBmcBlock = (blockKey, extraClass = "") => {
    const meta = content.sec3.blocks[blockKey];
    const items = bmc[blockKey] || [];
    const isEditing = editingBlock === blockKey;

    return (
      <div className={`bmc-block ${extraClass}`} key={blockKey}>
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
            className={`bmc-add-btn ${isEditing ? "active" : ""}`}
            onClick={() => {
              setEditingBlock(isEditing ? null : blockKey);
              setNewItemText("");
            }}
            title={content.sec3.addTitle}
            aria-label={content.sec3.addTitle}
          >
            <Plus size={14} />
          </button>
        </div>

        <ul className="bmc-items">
          {items.map((item, idx) => (
            <li key={`${blockKey}-${idx}`}>
              <span className="bmc-item-text">{item}</span>
              <button
                type="button"
                className="bmc-delete-btn"
                onClick={() => handleRemoveBmcItem(blockKey, idx)}
                title={content.sec3.deleteTitle}
                aria-label={content.sec3.deleteTitle}
              >
                <Trash2 size={13} />
              </button>
            </li>
          ))}
        </ul>

        {isEditing && (
          <div className="bmc-add-input">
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
        </div>
      </div>
    );
  };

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
              onClick={handleJumpToBmc}
            >
              <Layers size={16} />
              <span>{content.ctaBmc}</span>
            </button>
          </div>
        </div>
      </section>

      {/* 9 Navigation Tabs */}
      <nav className="case-tabs-nav-bar" aria-label={content.tabsAriaLabel}>
        <div className="container tabs-scroll-wrapper">
          {content.tabs.map((tab) => {
            const IconComponent = TAB_ICONS[tab.id];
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
            TAB 2: Multi-Sided Value Creation
        ============================================================ */}
        {activeTab === "value" && (
          <section className="case-tab-content">
            <div className="case-section-intro">
              <span className="case-eyebrow">{content.sec2.eyebrow}</span>
              <h2>{content.sec2.title}</h2>
              <p>{content.sec2.subtitle}</p>
            </div>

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
            TAB 3: Interactive Business Model Canvas (BMC)
        ============================================================ */}
        {activeTab === "bmc" && (
          <section className="case-tab-content" id="bmc-section">
            <div className="case-section-intro flex-between">
              <div>
                <span className="case-eyebrow">{content.sec3.eyebrow}</span>
                <h2>{content.sec3.title}</h2>
                <p>{content.sec3.subtitle}</p>
              </div>
              <div className="bmc-header-actions">
                <span className="bmc-saved-hint">
                  <CheckCircle2 size={14} />
                  <span>{content.sec3.savedHint}</span>
                </span>
                <button
                  type="button"
                  className="chic-btn chic-btn-ghost btn-sm"
                  onClick={handleResetBMC}
                >
                  <RotateCcw size={15} />
                  <span>{content.sec3.resetBtn}</span>
                </button>
              </div>
            </div>

            <div className="bmc-canvas-shell">
              <div className="bmc-grid">
                {/* Col 1: Key Partnerships */}
                {renderBmcBlock("keyPartnerships", "bmc-tall")}

                {/* Col 2: Key Activities + Key Resources */}
                <div className="bmc-block-column">
                  {renderBmcBlock("keyActivities")}
                  {renderBmcBlock("keyResources")}
                </div>

                {/* Col 3: Value Propositions (Center Highlight) */}
                {renderBmcBlock("valuePropositions", "bmc-tall bmc-featured")}

                {/* Col 4: Customer Relationships + Channels */}
                <div className="bmc-block-column">
                  {renderBmcBlock("customerRelationships")}
                  {renderBmcBlock("channels")}
                </div>

                {/* Col 5: Customer Segments */}
                {renderBmcBlock("customerSegments", "bmc-tall")}
              </div>

              {/* Bottom Row: Cost Structure & Revenue Streams */}
              <div className="bmc-bottom-row">
                {renderBmcBlock("costStructure", "bmc-bottom-block")}
                {renderBmcBlock(
                  "revenueStreams",
                  "bmc-bottom-block bmc-revenue"
                )}
              </div>
            </div>
          </section>
        )}

        {/* ============================================================
            TAB 4: Competitor Analysis & Differentiation
        ============================================================ */}
        {activeTab === "competitors" && (
          <section className="case-tab-content">
            <div className="case-section-intro">
              <span className="case-eyebrow">{content.sec4.eyebrow}</span>
              <h2>{content.sec4.title}</h2>
              <p>{content.sec4.subtitle}</p>
            </div>

            <div className="case-card full-width">
              <div className="table-responsive">
                <table className="case-table competitor-table competitor-table-wide">
                  <thead>
                    <tr>
                      {content.sec4.headers.map((head, idx) => (
                        <th key={idx} className={idx === 1 ? "col-fitland" : ""}>
                          {head}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {content.sec4.rows.map((row, idx) => (
                      <tr key={idx}>
                        <td className="td-strong">{row.feature}</td>
                        <td
                          className={`col-fitland td-fitland ${
                            row.fitlandHighlight ? "td-fitland-green" : ""
                          }`}
                        >
                          {row.fitland}
                        </td>
                        {row.cells.map((cell, cIdx) => (
                          <td key={cIdx}>
                            {cell.research ? (
                              <span className="badge-research">{cell.text}</span>
                            ) : (
                              cell.text
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* In-Depth Competitor Profile Cards */}
            <div className="competitor-profiles-section">
              <div className="competitor-profiles-head">
                <h3>{content.sec4.profilesTitle}</h3>
                <p>{content.sec4.profilesSubtitle}</p>
              </div>

              <div className="competitor-profiles-grid">
                {content.sec4.profiles.map((comp, idx) => (
                  <article className={`competitor-profile-card tone-${comp.tone}`} key={idx}>
                    <div className="comp-card-head">
                      <h4>{comp.name}</h4>
                      <span className={`comp-type-badge tone-${comp.tone}`}>
                        {comp.tag}
                      </span>
                    </div>

                    <div className="comp-meta-list">
                      <div className="comp-meta-item">
                        <strong>{content.sec4.profileLabels.valueProp}</strong>
                        <p>{comp.valueProp}</p>
                      </div>
                      <div className="comp-meta-item">
                        <strong>{content.sec4.profileLabels.revenue}</strong>
                        <p>{comp.revenue}</p>
                      </div>
                      <div className="comp-meta-item">
                        <strong>{content.sec4.profileLabels.library}</strong>
                        <p>{comp.library}</p>
                      </div>
                      <div className="comp-meta-item">
                        <strong>{content.sec4.profileLabels.strengths}</strong>
                        <p>{comp.strengths}</p>
                      </div>
                      <div className="comp-meta-item">
                        <strong>{content.sec4.profileLabels.weaknesses}</strong>
                        <p>{comp.weaknesses}</p>
                      </div>
                    </div>

                    <div className="comp-edge-box">
                      <strong>{content.sec4.profileLabels.fitlandEdge}</strong>
                      <p>{comp.fitlandEdge}</p>
                    </div>

                    <div className="comp-market-footer">
                      <span>{content.sec4.profileLabels.marketData}</span>
                      <span className="badge-research">{comp.marketData}</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Upcoming Exercise Library Strategic Differentiation Card */}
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
            TAB 5: Personas & Customer Journey Map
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
            TAB 6: Digital Marketing & AIDA Funnel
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
            TAB 7: Revenue Model & Unit Economics Calculator
        ============================================================ */}
        {activeTab === "economics" && (
          <section className="case-tab-content">
            <div className="case-section-intro">
              <span className="case-eyebrow">{content.sec7.eyebrow}</span>
              <h2>{content.sec7.title}</h2>
              <p>{content.sec7.subtitle}</p>
            </div>

            <div className="economics-wrapper-grid">
              {/* Controls Column */}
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

              {/* Results Column */}
              <div className="economics-results-card">
                <h3>{content.sec7.resultsTitle}</h3>

                <div className="econ-metrics-grid">
                  <div className="econ-tile">
                    <span>{content.sec7.metrics.arpu}</span>
                    <strong>{formatCurrency(economics.arpu)}</strong>
                    <small>{content.sec7.metrics.arpuSub}</small>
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
            TAB 8: Security, Privacy & Academic Disclosure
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
            TAB 9: Product Strategic Roadmap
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
