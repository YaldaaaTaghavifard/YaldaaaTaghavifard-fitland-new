import React, { useState } from 'react';
import {
  ArrowLeftRight,
  ArrowRight,
  Database,
  Banknote,
  User,
  Building2,
  Dumbbell,
  Cpu,
  CreditCard,
  ShoppingBag,
  CheckCircle2,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { phase2BusinessData } from '../../data/phase2BusinessData';

const NODE_ICONS = {
  member: User,
  payer: User,
  platform: Cpu,
  gym: Building2,
  trainer: Dumbbell,
  gateway: CreditCard,
  store: ShoppingBag,
  ops: Database,
};

export default function InteractiveFlowDiagrams() {
  const { language } = useLanguage();
  const isFa = language === 'fa';
  const data = phase2BusinessData[language]?.flowDiagrams || phase2BusinessData.fa.flowDiagrams;

  const [diagramMode, setDiagramMode] = useState('data'); // 'data' | 'cash'
  const [selectedDataNodeId, setSelectedDataNodeId] = useState('platform');
  const [cashTxType, setCashTxType] = useState('membership');
  const [selectedCashNodeId, setSelectedCashNodeId] = useState('platform');

  const selectedDataNode =
    data.dataFlow.nodes.find((n) => n.id === selectedDataNodeId) || data.dataFlow.nodes[0];

  const currentCashScenario =
    data.cashFlow.scenarios[cashTxType] || data.cashFlow.scenarios.membership;

  const selectedCashNode =
    currentCashScenario.nodes.find((n) => n.id === selectedCashNodeId) ||
    currentCashScenario.nodes[0];

  const handleTxTypeChange = (typeId) => {
    setCashTxType(typeId);
    const nextNodes = data.cashFlow.scenarios[typeId]?.nodes || [];
    if (nextNodes.length > 0) {
      setSelectedCashNodeId(nextNodes[0].id);
    }
  };

  return (
    <div className="p2-flow-wrapper">
      <div className="p2-section-head">
        <div>
          <h3>{data.title}</h3>
          <p className="text-muted">{data.subtitle}</p>
        </div>
        <div className="p2-mode-switch" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={diagramMode === 'data'}
            className={`btn btn-sm ${diagramMode === 'data' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setDiagramMode('data')}
          >
            <Database size={16} />
            {data.tabs.data}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={diagramMode === 'cash'}
            className={`btn btn-sm ${diagramMode === 'cash' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setDiagramMode('cash')}
          >
            <Banknote size={16} />
            {data.tabs.cash}
          </button>
        </div>
      </div>

      {diagramMode === 'data' ? (
        <div className="p2-diagram-panel">
          <p className="p2-diagram-hint">{data.dataFlow.hint}</p>

          {/* Interactive Data Flow Nodes */}
          <div className="p2-nodes-chain">
            {data.dataFlow.nodes.map((node, index) => {
              const Icon = NODE_ICONS[node.id] || Cpu;
              const active = selectedDataNode.id === node.id;
              return (
                <React.Fragment key={node.id}>
                  <button
                    type="button"
                    className={`p2-flow-node ${active ? 'active' : ''}`}
                    onClick={() => setSelectedDataNodeId(node.id)}
                  >
                    <div className="p2-node-icon">
                      <Icon size={22} />
                    </div>
                    <strong>{node.title}</strong>
                    <span>{node.subtitle}</span>
                  </button>
                  {index < data.dataFlow.nodes.length - 1 && (
                    <div className="p2-flow-connector" aria-hidden="true">
                      <ArrowLeftRight size={18} />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Selected Data Node Inspector */}
          <div className="p2-node-inspector">
            <div className="p2-inspector-header">
              <div>
                <span className="p2-inspector-tag">{isFa ? 'بازیگر انتخاب‌شده' : 'Selected Actor'}</span>
                <h4>{selectedDataNode.title}</h4>
              </div>
              <p className="text-muted" style={{ margin: 0 }}>{selectedDataNode.role}</p>
            </div>
            <div className="p2-inspector-cols">
              <div className="p2-inspector-col">
                <h5>{isFa ? 'داده‌های ارسالی به سامانه' : 'Data Sent to System'}</h5>
                <ul>
                  {selectedDataNode.sends.map((item, i) => (
                    <li key={i}>
                      <CheckCircle2 size={15} className="text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p2-inspector-col">
                <h5>{isFa ? 'داده‌های دریافتی از سامانه' : 'Data Received from System'}</h5>
                <ul>
                  {selectedDataNode.receives.map((item, i) => (
                    <li key={i}>
                      <CheckCircle2 size={15} style={{ color: '#10b981' }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="p2-diagram-panel">
          <div className="p2-cash-controls">
            <p className="p2-diagram-hint" style={{ margin: 0 }}>{data.cashFlow.hint}</p>
            <div className="p2-tx-switcher">
              {data.cashFlow.txTypes.map((tx) => (
                <button
                  key={tx.id}
                  type="button"
                  className={`btn btn-sm ${cashTxType === tx.id ? 'btn-primary' : 'btn-outline'}`}
                  onClick={() => handleTxTypeChange(tx.id)}
                >
                  {tx.label}
                </button>
              ))}
            </div>
          </div>

          <div className="p2-cash-summary">{currentCashScenario.summary}</div>

          {/* Interactive Cash Flow Actor Nodes */}
          <div className="p2-nodes-chain">
            {currentCashScenario.nodes.map((node, index) => {
              const Icon = NODE_ICONS[node.id] || Banknote;
              const active = selectedCashNode.id === node.id;
              return (
                <React.Fragment key={node.id}>
                  <button
                    type="button"
                    className={`p2-flow-node cash ${active ? 'active' : ''}`}
                    onClick={() => setSelectedCashNodeId(node.id)}
                  >
                    <div className="p2-node-icon cash">
                      <Icon size={22} />
                    </div>
                    <strong>{node.title}</strong>
                    <span>{node.role}</span>
                  </button>
                  {index < currentCashScenario.nodes.length - 1 && (
                    <div className="p2-flow-connector" aria-hidden="true">
                      <ArrowRight size={18} style={{ transform: isFa ? 'rotate(180deg)' : 'none' }} />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Step-by-step Cash Ledger */}
          <div className="p2-cash-steps">
            {currentCashScenario.steps.map((step, i) => (
              <div key={i} className="p2-cash-step-row">
                <span className="p2-step-num">{i + 1}</span>
                <span className="p2-step-from">{step.from}</span>
                <ArrowRight size={15} style={{ transform: isFa ? 'rotate(180deg)' : 'none', color: 'var(--primary)' }} />
                <span className="p2-step-to">{step.to}</span>
                <span className="p2-step-amount">{step.amountLabel}</span>
              </div>
            ))}
          </div>

          {/* Selected Cash Node Inspector */}
          <div className="p2-node-inspector">
            <div className="p2-inspector-header">
              <div>
                <span className="p2-inspector-tag">{isFa ? 'جزئیات نقش مالی' : 'Financial Role Details'}</span>
                <h4>{selectedCashNode.title} — {selectedCashNode.role}</h4>
              </div>
            </div>
            <p style={{ margin: 0, lineHeight: 1.8 }}>{selectedCashNode.detail}</p>
          </div>
        </div>
      )}
    </div>
  );
}
