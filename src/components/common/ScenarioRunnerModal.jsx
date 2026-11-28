import { useState } from "react";
import {
  X,
  Play,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Clock,
  Sparkles,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { scenariosList } from "../../services/scenarioService";
import { dataService } from "../../services/dataService";
import { useLanguage } from "../../context/LanguageContext";

export default function ScenarioRunnerModal({ isOpen, onClose }) {
  const { isRtl } = useLanguage();
  const [results, setResults] = useState({});
  const [runningId, setRunningId] = useState(null);
  const [expandedId, setExpandedId] = useState("SCN-01");
  const [isRunningAll, setIsRunningAll] = useState(false);

  if (!isOpen) return null;

  const runSingle = async (scenario) => {
    setRunningId(scenario.id);
    try {
      const res = await scenario.run();
      setResults((prev) => ({
        ...prev,
        [scenario.id]: {
          passed: true,
          details: isRtl ? res.details : res.detailsEn || res.details,
          timestamp: new Date().toLocaleTimeString(),
        },
      }));
    } catch (err) {
      setResults((prev) => ({
        ...prev,
        [scenario.id]: {
          passed: false,
          error: err.message,
          timestamp: new Date().toLocaleTimeString(),
        },
      }));
    } finally {
      setRunningId(null);
    }
  };

  const runAll = async () => {
    setIsRunningAll(true);
    for (const scn of scenariosList) {
      await runSingle(scn);
    }
    setIsRunningAll(false);
  };

  const handleResetData = () => {
    dataService.resetDemoData();
    setResults({});
  };

  const passedCount = Object.values(results).filter((r) => r.passed).length;

  return (
    <div className="scenario-modal-backdrop">
      <div className="scenario-modal-panel">
        <div className="scenario-modal-header">
          <div>
            <div className="scenario-badge-title">
              <Sparkles size={18} className="text-primary" />
              <h3>
                {isRtl
                  ? "موتور ارزیابی سناریوهای عملیاتی فیت‌لند"
                  : "FitLand Live Operational Scenarios Evaluator"}
              </h3>
            </div>
            <p className="scenario-sub">
              {isRtl
                ? "اجرای زنده تست‌های کاربردی به شیوه Given / When / Then مطابق الزامات ارزیابی دانشگاهی"
                : "Real-time execution of end-to-end workflows using Given / When / Then academic criteria"}
            </p>
          </div>
          <button type="button" className="modal-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="scenario-toolbar">
          <div className="scenario-counter">
            <span>{isRtl ? "تست‌های پاس‌شده:" : "Passed Tests:"}</span>
            <strong className="text-emerald-500 font-mono">
              {passedCount} / {scenariosList.length}
            </strong>
          </div>

          <div className="scenario-actions">
            <button
              type="button"
              className="chic-btn chic-btn-ghost btn-sm"
              onClick={handleResetData}
            >
              <RotateCcw size={14} />
              <span>{isRtl ? "بازنشانی دیتابیس دمو" : "Reset Demo Data"}</span>
            </button>

            <button
              type="button"
              className="chic-btn chic-btn-primary btn-sm"
              disabled={isRunningAll}
              onClick={runAll}
            >
              <Play size={14} />
              <span>
                {isRunningAll
                  ? isRtl
                    ? "در حال اجرای کلیه تست‌ها..."
                    : "Running all scenarios..."
                  : isRtl
                  ? "اجرای همه سناریوها"
                  : "Run All Scenarios"}
              </span>
            </button>
          </div>
        </div>

        <div className="scenarios-scroll-list">
          {scenariosList.map((scn) => {
            const res = results[scn.id];
            const isRunning = runningId === scn.id;
            const isExpanded = expandedId === scn.id;

            return (
              <div
                key={scn.id}
                className={`scenario-card ${
                  res?.passed ? "passed" : res?.passed === false ? "failed" : ""
                }`}
              >
                <div
                  className="scenario-card-header"
                  onClick={() => setExpandedId(isExpanded ? null : scn.id)}
                >
                  <div className="header-meta">
                    <span className="scn-id">{scn.id}</span>
                    <strong className="scn-title">
                      {isRtl ? scn.title : scn.titleEn || scn.title}
                    </strong>
                    <span className="scn-cat">{scn.category}</span>
                  </div>

                  <div className="header-status-box">
                    {isRunning ? (
                      <span className="status-indicator running">
                        <Clock size={15} className="animate-spin" />
                        {isRtl ? "در حال اجرا..." : "Running..."}
                      </span>
                    ) : res?.passed ? (
                      <span className="status-indicator success">
                        <CheckCircle2 size={16} />
                        {isRtl ? "پاس شد ✓" : "Passed ✓"}
                      </span>
                    ) : res?.passed === false ? (
                      <span className="status-indicator fail">
                        <XCircle size={16} />
                        {isRtl ? "رد شد" : "Failed"}
                      </span>
                    ) : (
                      <span className="status-indicator idle">
                        {isRtl ? "آماده اجرا" : "Ready"}
                      </span>
                    )}

                    <button
                      type="button"
                      className="run-btn"
                      disabled={isRunning}
                      onClick={(e) => {
                        e.stopPropagation();
                        runSingle(scn);
                      }}
                    >
                      <Play size={13} />
                      {isRtl ? "تست" : "Run"}
                    </button>

                    {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </div>
                </div>

                {isExpanded && (
                  <div className="scenario-card-body">
                    <div className="gwt-grid">
                      <div className="gwt-col">
                        <span className="gwt-label">
                          {isRtl ? "Given (فرض اولیه):" : "Given (Precondition):"}
                        </span>
                        <p>{isRtl ? scn.given : scn.givenEn || scn.given}</p>
                      </div>
                      <div className="gwt-col">
                        <span className="gwt-label">
                          {isRtl ? "When (اقدام کاربر/سیستم):" : "When (Action):"}
                        </span>
                        <p>{isRtl ? scn.when : scn.whenEn || scn.when}</p>
                      </div>
                      <div className="gwt-col">
                        <span className="gwt-label">
                          {isRtl ? "Then (خروجی و انتظار):" : "Then (Expected Result):"}
                        </span>
                        <p>{isRtl ? scn.then : scn.thenEn || scn.then}</p>
                      </div>
                    </div>

                    {res && (
                      <div
                        className={`execution-result-box ${
                          res.passed ? "res-ok" : "res-err"
                        }`}
                      >
                        <strong>
                          {isRtl ? "خروجی اجرای زنده:" : "Live Execution Output:"}
                        </strong>
                        <p>{res.passed ? res.details : res.error}</p>
                        <small className="exec-time">
                          {isRtl ? "زمان اجرا:" : "Executed at:"} {res.timestamp}
                        </small>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
