import React, { useMemo, useState } from 'react';
import { Calculator, RotateCcw, Info, Clock, TrendingDown, ShieldAlert, Wallet } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { useLanguage } from '../../context/LanguageContext';

// All default values are explicitly labeled as hypothetical (فرضی) for academic simulation.
const DEFAULT_INPUTS = {
  membersCount: 120,
  monthlyBookings: 360,
  traditionalCoordMinutes: 8,
  digitalCoordMinutes: 1.5,
  hourlyStaffCost: 150000, // Toman/hour (hypothetical)
  monthlyErrors: 14,
  costPerError: 250000, // Toman/error (hypothetical)
};

export default function EconomicBenefitsCalculator() {
  const { language } = useLanguage();
  const isFa = language === 'fa';
  const [inputs, setInputs] = useState(DEFAULT_INPUTS);

  const handleNumberChange = (key, rawValue, min = 0, max = 10000000) => {
    const parsed = Number(rawValue);
    if (Number.isNaN(parsed)) return;
    const clamped = Math.max(min, Math.min(max, parsed));
    setInputs((prev) => ({ ...prev, [key]: clamped }));
  };

  const resetDefaults = () => setInputs(DEFAULT_INPUTS);

  const results = useMemo(() => {
    const {
      membersCount,
      monthlyBookings,
      traditionalCoordMinutes,
      digitalCoordMinutes,
      hourlyStaffCost,
      monthlyErrors,
      costPerError,
    } = inputs;

    // Total monthly coordination events = bookings + at least 1 admin/plan/billing touchpoint per active member
    const totalInteractions = monthlyBookings + membersCount;
    const traditionalHours = (totalInteractions * traditionalCoordMinutes) / 60;
    const digitalHours = (totalInteractions * digitalCoordMinutes) / 60;
    const savedHours = Math.max(0, traditionalHours - digitalHours);

    const traditionalLaborCost = traditionalHours * hourlyStaffCost;
    const digitalLaborCost = digitalHours * hourlyStaffCost;
    const traditionalErrorCost = monthlyErrors * costPerError;
    // Hypothetical operational model: digital capacity & stock guards reduce coordination errors significantly (still assumes non-zero residual human error = 15% of manual errors)
    const residualDigitalErrorCost = Math.round(monthlyErrors * 0.15 * costPerError);

    const totalTraditionalCost = Math.round(traditionalLaborCost + traditionalErrorCost);
    const totalDigitalCost = Math.round(digitalLaborCost + residualDigitalErrorCost);
    const avoidableOperationalCost = Math.max(0, totalTraditionalCost - totalDigitalCost);
    const timeReductionPct =
      traditionalHours > 0 ? Math.max(0, ((traditionalHours - digitalHours) / traditionalHours) * 100) : 0;

    return {
      totalInteractions,
      traditionalHours: Number(traditionalHours.toFixed(1)),
      digitalHours: Number(digitalHours.toFixed(1)),
      savedHours: Number(savedHours.toFixed(1)),
      traditionalLaborCost: Math.round(traditionalLaborCost),
      digitalLaborCost: Math.round(digitalLaborCost),
      traditionalErrorCost: Math.round(traditionalErrorCost),
      residualDigitalErrorCost,
      totalTraditionalCost,
      totalDigitalCost,
      avoidableOperationalCost,
      timeReductionPct: Number(timeReductionPct.toFixed(1)),
    };
  }, [inputs]);

  const formatNum = (val) => new Intl.NumberFormat(isFa ? 'fa-IR' : 'en-US').format(val);

  const hoursChartData = [
    {
      name: isFa ? 'روش سنتی' : 'Traditional',
      hours: results.traditionalHours,
    },
    {
      name: isFa ? 'فیت‌لند دیجیتال' : 'FitLand Digital',
      hours: results.digitalHours,
    },
  ];

  const costChartData = [
    {
      name: isFa ? 'روش سنتی' : 'Traditional',
      labor: Math.round(results.traditionalLaborCost / 1000000 * 100) / 100,
      errors: Math.round(results.traditionalErrorCost / 1000000 * 100) / 100,
    },
    {
      name: isFa ? 'فیت‌لند دیجیتال' : 'FitLand Digital',
      labor: Math.round(results.digitalLaborCost / 1000000 * 100) / 100,
      errors: Math.round(results.residualDigitalErrorCost / 1000000 * 100) / 100,
    },
  ];

  return (
    <div className="p2-calc-wrapper">
      <div className="p2-section-head">
        <div>
          <span className="p2-hypothetical-badge">
            <ShieldAlert size={14} />
            {isFa ? 'مدل شبیه‌سازی فرضی (Hypothetical) — بدون ادعای آمار میدانی' : 'Hypothetical Simulation Model — No Fabricated Market Stats'}
          </span>
          <h3>
            <Calculator size={20} style={{ color: 'var(--primary)' }} />
            {isFa ? 'ماشین‌حساب برخط منافع اقتصادی (مقایسه روش سنتی در برابر FitLand)' : 'Online Economic Benefits Calculator (Traditional vs. FitLand)'}
          </h3>
          <p className="text-muted">
            {isFa
              ? 'با تغییر ورودی‌های زیر، اثر دیجیتالی‌سازی رزرو کلاس، پیگیری اعضا و کاهش خطاهای دستی را بر زمان کاری و هزینه‌های عملیاتی باشگاه مشاهده کنید.'
              : 'Adjust the hypothetical club inputs below to inspect how FitLand affects monthly coordination hours and avoidable operational costs.'}
          </p>
        </div>
        <button type="button" className="btn btn-outline btn-sm" onClick={resetDefaults}>
          <RotateCcw size={15} />
          {isFa ? 'بازنشانی مقادیر فرضی' : 'Reset Defaults'}
        </button>
      </div>

      {/* 7 Adjustable Inputs */}
      <div className="p2-calc-inputs-grid">
        <div className="p2-calc-field">
          <label htmlFor="calc-members">
            {isFa ? '۱. تعداد اعضای فعال باشگاه (نفر)' : '1. Active Club Members'}
          </label>
          <input
            id="calc-members"
            type="number"
            min="1"
            max="5000"
            value={inputs.membersCount}
            onChange={(e) => handleNumberChange('membersCount', e.target.value, 1, 5000)}
          />
          <input
            type="range"
            min="10"
            max="1000"
            step="10"
            value={Math.min(1000, inputs.membersCount)}
            onChange={(e) => handleNumberChange('membersCount', e.target.value, 1, 5000)}
          />
        </div>

        <div className="p2-calc-field">
          <label htmlFor="calc-bookings">
            {isFa ? '۲. تعداد رزرو کلاس ماهانه' : '2. Monthly Class Bookings'}
          </label>
          <input
            id="calc-bookings"
            type="number"
            min="0"
            max="20000"
            value={inputs.monthlyBookings}
            onChange={(e) => handleNumberChange('monthlyBookings', e.target.value, 0, 20000)}
          />
          <input
            type="range"
            min="0"
            max="3000"
            step="20"
            value={Math.min(3000, inputs.monthlyBookings)}
            onChange={(e) => handleNumberChange('monthlyBookings', e.target.value, 0, 20000)}
          />
        </div>

        <div className="p2-calc-field">
          <label htmlFor="calc-trad-min">
            {isFa ? '۳. میانگین زمان هماهنگی سنتی هر تعامل (دقیقه - فرضی)' : '3. Avg Traditional Time / Task (min, hypothetical)'}
          </label>
          <input
            id="calc-trad-min"
            type="number"
            min="1"
            max="60"
            step="0.5"
            value={inputs.traditionalCoordMinutes}
            onChange={(e) => handleNumberChange('traditionalCoordMinutes', e.target.value, 1, 60)}
          />
        </div>

        <div className="p2-calc-field">
          <label htmlFor="calc-dig-min">
            {isFa ? '۴. میانگین زمان هماهنگی با FitLand (دقیقه - فرضی)' : '4. Avg Digital Time / Task (min, hypothetical)'}
          </label>
          <input
            id="calc-dig-min"
            type="number"
            min="0.2"
            max="30"
            step="0.1"
            value={inputs.digitalCoordMinutes}
            onChange={(e) => handleNumberChange('digitalCoordMinutes', e.target.value, 0.2, 30)}
          />
        </div>

        <div className="p2-calc-field">
          <label htmlFor="calc-hourly">
            {isFa ? '۵. هزینه ساعتی نیروی پذیرش/مدیریت (تومان - فرضی)' : '5. Staff Hourly Cost (Toman, hypothetical)'}
          </label>
          <input
            id="calc-hourly"
            type="number"
            min="10000"
            max="2000000"
            step="10000"
            value={inputs.hourlyStaffCost}
            onChange={(e) => handleNumberChange('hourlyStaffCost', e.target.value, 10000, 2000000)}
          />
        </div>

        <div className="p2-calc-field">
          <label htmlFor="calc-errors">
            {isFa ? '۶. تعداد رزرو تکراری / خطای ثبت ماهانه در روش سنتی (فرضی)' : '6. Monthly Manual Errors / Overbookings (hypothetical)'}
          </label>
          <input
            id="calc-errors"
            type="number"
            min="0"
            max="500"
            value={inputs.monthlyErrors}
            onChange={(e) => handleNumberChange('monthlyErrors', e.target.value, 0, 500)}
          />
        </div>

        <div className="p2-calc-field">
          <label htmlFor="calc-err-cost">
            {isFa ? '۷. برآورد هزینه هر خطای عملیاتی/مالی (تومان - فرضی)' : '7. Est. Cost per Operational Error (Toman, hypothetical)'}
          </label>
          <input
            id="calc-err-cost"
            type="number"
            min="0"
            max="5000000"
            step="25000"
            value={inputs.costPerError}
            onChange={(e) => handleNumberChange('costPerError', e.target.value, 0, 5000000)}
          />
        </div>
      </div>

      {/* 4 Output KPIs */}
      <div className="p2-calc-kpis">
        <div className="p2-kpi-card">
          <div className="p2-kpi-icon"><Clock size={20} /></div>
          <span className="p2-kpi-label">{isFa ? 'ساعات صرفه‌جویی ماهانه (فرضی)' : 'Monthly Saved Hours (Hypothetical)'}</span>
          <strong className="p2-kpi-value">
            {formatNum(results.savedHours)} {isFa ? 'ساعت' : 'hrs'}
          </strong>
          <small className="text-muted">
            {isFa
              ? `سنتی: ${formatNum(results.traditionalHours)} ساعت ← دیجیتال: ${formatNum(results.digitalHours)} ساعت`
              : `Traditional: ${formatNum(results.traditionalHours)}h → Digital: ${formatNum(results.digitalHours)}h`}
          </small>
        </div>

        <div className="p2-kpi-card highlight">
          <div className="p2-kpi-icon"><Wallet size={20} /></div>
          <span className="p2-kpi-label">{isFa ? 'هزینه عملیاتی قابل اجتناب ماهانه (فرضی)' : 'Avoidable Monthly Cost (Hypothetical)'}</span>
          <strong className="p2-kpi-value">
            {formatNum(results.avoidableOperationalCost)} {isFa ? 'تومان' : 'Toman'}
          </strong>
          <small className="text-muted">
            {isFa ? 'مجموع صرفه‌جویی زمان نیرو + کاهش خطا' : 'Labor time saved + error reduction'}
          </small>
        </div>

        <div className="p2-kpi-card">
          <div className="p2-kpi-icon"><TrendingDown size={20} /></div>
          <span className="p2-kpi-label">{isFa ? 'درصد کاهش زمان هماهنگی (فرضی)' : 'Coordination Time Reduction (%)'}</span>
          <strong className="p2-kpi-value">{formatNum(results.timeReductionPct)}٪</strong>
          <small className="text-muted">
            {isFa
              ? `بر مبنای ${formatNum(results.totalInteractions)} تعامل ماهانه`
              : `Across ${formatNum(results.totalInteractions)} monthly touchpoints`}
          </small>
        </div>

        <div className="p2-kpi-card">
          <div className="p2-kpi-icon"><Info size={20} /></div>
          <span className="p2-kpi-label">{isFa ? 'تفاوت هزینه کل (قبل در برابر بعد - فرضی)' : 'Total Cost Comparison (Before vs After)'}</span>
          <strong className="p2-kpi-value">
            {formatNum(results.totalTraditionalCost)} → {formatNum(results.totalDigitalCost)}
          </strong>
          <small className="text-muted">{isFa ? 'تومان در ماه (برآورد فرضی)' : 'Toman / month (hypothetical)'}</small>
        </div>
      </div>

      {/* Interactive Recharts Comparison */}
      <div className="p2-charts-grid">
        <div className="p2-chart-box">
          <h4>{isFa ? 'مقایسه ساعات کاری ماهانه هماهنگی (ساعت)' : 'Monthly Coordination Hours Comparison'}</h4>
          <div style={{ width: '100%', height: 240 }} dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={hoursChartData} margin={{ top: 12, right: 16, left: 0, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.25)" />
                <XAxis dataKey="name" tick={{ fill: 'currentColor', fontSize: 12 }} />
                <YAxis tick={{ fill: 'currentColor', fontSize: 12 }} />
                <Tooltip />
                <Bar
                  dataKey="hours"
                  name={isFa ? 'ساعات ماهانه' : 'Monthly Hours'}
                  fill="#ff6b35"
                  radius={[8, 8, 0, 0]}
                  barSize={48}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="p2-chart-box">
          <h4>{isFa ? 'مقایسه هزینه کل عملیاتی (میلیون تومان - فرضی)' : 'Total Operational Cost (Million Toman - Hypothetical)'}</h4>
          <div style={{ width: '100%', height: 240 }} dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={costChartData} margin={{ top: 12, right: 16, left: 0, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.25)" />
                <XAxis dataKey="name" tick={{ fill: 'currentColor', fontSize: 12 }} />
                <YAxis tick={{ fill: 'currentColor', fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Bar
                  dataKey="labor"
                  stackId="a"
                  name={isFa ? 'هزینه زمان نیرو (میلیون تومان)' : 'Labor Cost (M Toman)'}
                  fill="#3b82f6"
                  radius={[0, 0, 0, 0]}
                  barSize={48}
                />
                <Bar
                  dataKey="errors"
                  stackId="a"
                  name={isFa ? 'هزینه خطاهای ثبت (میلیون تومان)' : 'Error Cost (M Toman)'}
                  fill="#f59e0b"
                  radius={[8, 8, 0, 0]}
                  barSize={48}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Transparent Formula Documentation */}
      <div className="p2-formula-box">
        <h4>{isFa ? 'فرمول‌های شفاف محاسبه (قابل دفاع در ارائه علمی)' : 'Transparent Calculation Formulas'}</h4>
        <ul>
          <li>
            <strong>{isFa ? 'تعداد کل تعاملات ماهانه:' : 'Total Monthly Interactions:'}</strong>{' '}
            {isFa
              ? 'تعداد رزرو کلاس ماهانه + (۱ تعامل پایش/برنامه/اقساط به ازای هر عضو فعال)'
              : 'Monthly Bookings + (1 admin/plan/billing touchpoint per active member)'}
          </li>
          <li>
            <strong>{isFa ? 'ساعات صرفه‌جویی‌شده ماهانه:' : 'Monthly Saved Hours:'}</strong>{' '}
            <code>(TotalInteractions × (TraditionalMin - DigitalMin)) / 60</code>
          </li>
          <li>
            <strong>{isFa ? 'هزینه عملیاتی روش سنتی (فرضی):' : 'Traditional Operational Cost (Hypothetical):'}</strong>{' '}
            <code>(TraditionalHours × HourlyStaffCost) + (MonthlyErrors × CostPerError)</code>
          </li>
          <li>
            <strong>{isFa ? 'هزینه عملیاتی با FitLand (فرضی):' : 'FitLand Digital Cost (Hypothetical):'}</strong>{' '}
            <code>(DigitalHours × HourlyStaffCost) + (MonthlyErrors × 0.15 × CostPerError)</code>{' '}
            <span className="text-muted">
              {isFa ? '(با فرض باقی‌ماندن ۱۵٪ خطای انسانی غیرسیستمی برای واقع‌گرایی مدل)' : '(retains a conservative 15% residual human error assumption)'}
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}
