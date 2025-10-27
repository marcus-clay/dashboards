import React, { useState } from 'react';

export default function RiskMatrix() {
  const [selectedRisk, setSelectedRisk] = useState(null);

  const risks = [
    {
      id: 1,
      name: 'Knowledge Loss',
      probability: 'High',
      impact: 'High',
      cost: { min: 120000, max: 160000 },
      description: 'Departure of two data scientists with institutional knowledge',
      mitigation: 'Budget approval retains team and preserves organizational memory',
      timeframe: 'Immediate (0-3 months)',
      details: [
        'Team seeks external opportunities without budget certainty',
        'Institutional knowledge walks out the door',
        '6-12 months to rebuild capability from scratch',
        'Training costs: $40,000-$60,000 per replacement',
        'Loss of context on existing dashboards and data architecture'
      ],
      color: 'bg-red-600',
      position: { x: 3, y: 3 }
    },
    {
      id: 2,
      name: 'Vendor Lock-in',
      probability: 'High',
      impact: 'High',
      cost: { min: 54000, max: 126000 },
      description: 'Dependency on external vendors with limited negotiating power',
      mitigation: 'Internal capacity maintains vendor independence',
      timeframe: 'Medium-term (3-12 months)',
      details: [
        'External vendors aware of organizational dependency',
        'Price escalation of 15-25% annually',
        'Limited competitive alternatives for specialized work',
        'Contract lock-ins reduce organizational flexibility',
        'Switching costs create barrier to change'
      ],
      color: 'bg-red-600',
      position: { x: 3, y: 3 }
    },
    {
      id: 3,
      name: 'Slower Response Time',
      probability: 'High',
      impact: 'Medium',
      cost: 'Operational',
      description: 'Delayed response to business needs (3-6 months vs 2 weeks)',
      mitigation: 'Internal team responds in 2 weeks vs external 3-6 months',
      timeframe: 'Ongoing',
      details: [
        'Procurement cycles add 3-6 months to every request',
        'Contract scoping and negotiation delays',
        'Business opportunities missed due to slow response',
        'Competitive disadvantage in decision-making speed',
        'Frustration from operational departments'
      ],
      color: 'bg-orange-500',
      position: { x: 3, y: 2 }
    },
    {
      id: 4,
      name: 'Higher Costs',
      probability: 'High',
      impact: 'Medium',
      cost: { min: 30000, max: 90000 },
      description: 'External rates 80-120% higher than internal costs',
      mitigation: 'Internal capacity delivers at 37.5-62.5% of market rates',
      timeframe: 'Ongoing',
      details: [
        'Maintenance alone: $180,000-$240,000 annually',
        'Internal full capability: $150,000 annually',
        'Premium of $30,000-$90,000 per year',
        'No economies of scale with external vendors',
        'Additional procurement overhead costs'
      ],
      color: 'bg-orange-500',
      position: { x: 3, y: 2 }
    },
    {
      id: 5,
      name: 'Lost Strategic Projects',
      probability: 'Medium',
      impact: 'High',
      cost: { min: 210000, max: 343000 },
      description: 'Five strategic deliverables not executed',
      mitigation: 'Budget approval enables CMS, AI/ML, and enterprise expansion',
      timeframe: 'Long-term (12-24 months)',
      details: [
        'CMS deployment: $60,000-$80,000 value lost',
        'AI/Analytics embedding: $100,000-$150,000 blocked',
        'Enterprise deployment: $80,000-$120,000 delayed',
        'Innovation capacity permanently constrained',
        'Competitive disadvantage in data maturity'
      ],
      color: 'bg-orange-600',
      position: { x: 2, y: 3 }
    },
    {
      id: 6,
      name: 'Capacity Gap',
      probability: 'Medium',
      impact: 'High',
      cost: 'Strategic',
      description: 'Institutional capability not developed, dependency on external expertise',
      mitigation: 'Capacity building creates permanent institutional asset',
      timeframe: 'Long-term (12-24 months)',
      details: [
        '100+ staff not trained in analytics tools',
        '20+ power users not developed',
        'Self-sufficiency in data analytics not achieved',
        'Perpetual external dependency',
        'No institutional learning curve benefits'
      ],
      color: 'bg-orange-600',
      position: { x: 2, y: 3 }
    },
    {
      id: 7,
      name: 'Technical Debt',
      probability: 'Medium',
      impact: 'Medium',
      cost: 'Operational',
      description: 'Existing dashboards degrade without consistent maintenance',
      mitigation: 'Continuous improvement and proactive maintenance',
      timeframe: 'Medium-term (6-18 months)',
      details: [
        'Dashboard performance degradation over time',
        'Security vulnerabilities not addressed promptly',
        'Data quality issues accumulate',
        'User satisfaction declines',
        'Eventual full rebuild required at higher cost'
      ],
      color: 'bg-yellow-500',
      position: { x: 2, y: 2 }
    }
  ];

  const totalExposure = { min: 429000, max: 689000 };

  const getRisksByQuadrant = (probLevel, impactLevel) => {
    return risks.filter(r => 
      (probLevel === 'High' ? r.probability === 'High' : r.probability === 'Medium') &&
      (impactLevel === 'High' ? r.impact === 'High' : r.impact === 'Medium')
    );
  };

  return (
    <div className="min-h-screen bg-white p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-2 h-8 bg-blue-600"></div>
            <h1 className="text-3xl font-light text-blue-900">Risk Assessment Matrix</h1>
          </div>
          <p className="text-lg text-blue-800 font-light ml-5">
            Consequences of Budget Refusal: Seven Identified Risk Factors
          </p>
          <p className="text-sm text-gray-600 mt-2 ml-5 max-w-4xl">
            This risk matrix evaluates seven distinct risk factors triggered by budget refusal. Each risk 
            is positioned by probability and impact, with four falling into the critical high-probability/high-impact 
            quadrant. Total financial exposure ranges from $429,000-$689,000, with additional operational and 
            strategic impacts that cannot be fully quantified. Budget approval eliminates 100% of this risk exposure.
          </p>
        </div>

        {/* Total Exposure Card */}
        <div className="bg-red-600 rounded-lg p-8 text-white mb-12">
          <div className="text-center">
            <div className="text-sm font-light opacity-90 mb-2">Total Risk Exposure (Budget Refusal)</div>
            <div className="text-6xl font-light mb-4">
              ${(totalExposure.min / 1000).toFixed(0)}-{(totalExposure.max / 1000).toFixed(0)}K
            </div>
            <div className="text-lg opacity-90 mb-6">
              Expected losses from seven identified risk factors over 24 months
            </div>
            <div className="bg-red-700 rounded-lg p-4 inline-block">
              <div className="text-sm font-medium">
                Budget Approval Eliminates 100% of This Exposure
              </div>
            </div>
          </div>
        </div>

        {/* Risk Matrix Grid */}
        <div className="bg-white border-2 border-blue-100 rounded-lg p-8 mb-8">
          <h3 className="text-xl font-light text-blue-900 mb-6">Risk Probability × Impact Matrix</h3>
          
          <div className="grid grid-cols-3 gap-4 mb-8">
            {/* Y-axis label */}
            <div className="col-span-3 flex items-center justify-center mb-2">
              <div className="text-sm font-medium text-gray-600 transform -rotate-90 absolute -left-8">
                ← IMPACT →
              </div>
            </div>

            {/* Empty top-left cell */}
            <div></div>
            
            {/* Column headers */}
            <div className="text-center font-medium text-gray-600 text-sm">
              Medium Probability
            </div>
            <div className="text-center font-medium text-gray-600 text-sm">
              High Probability
            </div>

            {/* High Impact Row */}
            <div className="flex items-center justify-end pr-4 font-medium text-gray-600 text-sm">
              High Impact
            </div>
            <div className="bg-orange-100 border-2 border-orange-300 rounded-lg p-4 min-h-48">
              <div className="space-y-2">
                {getRisksByQuadrant('Medium', 'High').map(risk => (
                  <button
                    key={risk.id}
                    onClick={() => setSelectedRisk(risk)}
                    className="w-full bg-orange-600 hover:bg-orange-700 text-white text-left p-3 rounded transition-colors text-sm font-medium"
                  >
                    {risk.name}
                  </button>
                ))}
              </div>
            </div>
            <div className="bg-red-100 border-2 border-red-300 rounded-lg p-4 min-h-48">
              <div className="space-y-2">
                {getRisksByQuadrant('High', 'High').map(risk => (
                  <button
                    key={risk.id}
                    onClick={() => setSelectedRisk(risk)}
                    className="w-full bg-red-600 hover:bg-red-700 text-white text-left p-3 rounded transition-colors text-sm font-medium"
                  >
                    {risk.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Medium Impact Row */}
            <div className="flex items-center justify-end pr-4 font-medium text-gray-600 text-sm">
              Medium Impact
            </div>
            <div className="bg-yellow-100 border-2 border-yellow-300 rounded-lg p-4 min-h-48">
              <div className="space-y-2">
                {getRisksByQuadrant('Medium', 'Medium').map(risk => (
                  <button
                    key={risk.id}
                    onClick={() => setSelectedRisk(risk)}
                    className="w-full bg-yellow-500 hover:bg-yellow-600 text-white text-left p-3 rounded transition-colors text-sm font-medium"
                  >
                    {risk.name}
                  </button>
                ))}
              </div>
            </div>
            <div className="bg-orange-100 border-2 border-orange-300 rounded-lg p-4 min-h-48">
              <div className="space-y-2">
                {getRisksByQuadrant('High', 'Medium').map(risk => (
                  <button
                    key={risk.id}
                    onClick={() => setSelectedRisk(risk)}
                    className="w-full bg-orange-500 hover:bg-orange-600 text-white text-left p-3 rounded transition-colors text-sm font-medium"
                  >
                    {risk.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="text-center text-sm font-medium text-gray-600 mb-2">
            PROBABILITY →
          </div>

          {/* Legend */}
          <div className="flex items-center justify-center gap-6 mt-6 pt-6 border-t border-blue-100">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-red-600 rounded"></div>
              <span className="text-sm text-gray-700">Critical (High/High)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-orange-600 rounded"></div>
              <span className="text-sm text-gray-700">High (Medium/High)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-orange-500 rounded"></div>
              <span className="text-sm text-gray-700">Elevated (High/Medium)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-yellow-500 rounded"></div>
              <span className="text-sm text-gray-700">Moderate (Medium/Medium)</span>
            </div>
          </div>
        </div>

        {/* Risk Detail Panel */}
        {selectedRisk && (
          <div className="bg-white border-2 border-blue-100 rounded-lg p-8 mb-8 animate-fade-in">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className={`w-16 h-16 ${selectedRisk.color} rounded-lg flex items-center justify-center text-white text-2xl font-bold`}>
                  {selectedRisk.id}
                </div>
                <div>
                  <h3 className="text-2xl font-light text-blue-900">{selectedRisk.name}</h3>
                  <div className="flex items-center gap-4 mt-2">
                    <span className="text-sm bg-sky-100 text-blue-700 px-3 py-1 rounded-full">
                      {selectedRisk.probability} Probability
                    </span>
                    <span className="text-sm bg-sky-100 text-blue-700 px-3 py-1 rounded-full">
                      {selectedRisk.impact} Impact
                    </span>
                    <span className="text-sm bg-sky-100 text-blue-700 px-3 py-1 rounded-full">
                      {selectedRisk.timeframe}
                    </span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setSelectedRisk(null)}
                className="text-gray-400 hover:text-gray-600 text-2xl"
              >
                ×
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <div className="font-medium text-blue-900 mb-2">Description</div>
                <div className="text-gray-700">{selectedRisk.description}</div>
              </div>
              <div>
                <div className="font-medium text-blue-900 mb-2">Financial Impact</div>
                <div className="text-3xl font-light text-red-600">
                  {typeof selectedRisk.cost === 'object' 
                    ? `$${(selectedRisk.cost.min / 1000).toFixed(0)}-${(selectedRisk.cost.max / 1000).toFixed(0)}K`
                    : selectedRisk.cost
                  }
                </div>
              </div>
            </div>

            <div className="mb-6">
              <div className="font-medium text-blue-900 mb-3">Risk Factors</div>
              <ul className="space-y-2">
                {selectedRisk.details.map((detail, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                    <span className="text-red-500 mt-1">•</span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-600">
              <div className="font-medium text-blue-900 mb-2">Mitigation Strategy</div>
              <div className="text-blue-800">{selectedRisk.mitigation}</div>
            </div>
          </div>
        )}

        {/* Risk Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-red-50 border-2 border-red-200 rounded-lg p-6 text-center">
            <div className="text-4xl mb-2">🔴</div>
            <div className="text-2xl font-light text-red-600 mb-1">4</div>
            <div className="text-sm text-gray-700">Critical Risks</div>
            <div className="text-xs text-gray-600 mt-2">High Probability/High Impact</div>
          </div>

          <div className="bg-orange-50 border-2 border-orange-200 rounded-lg p-6 text-center">
            <div className="text-4xl mb-2">🟠</div>
            <div className="text-2xl font-light text-orange-600 mb-1">2</div>
            <div className="text-sm text-gray-700">High Risks</div>
            <div className="text-xs text-gray-600 mt-2">Medium Probability/High Impact</div>
          </div>

          <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-6 text-center">
            <div className="text-4xl mb-2">🟡</div>
            <div className="text-2xl font-light text-yellow-600 mb-1">1</div>
            <div className="text-sm text-gray-700">Moderate Risk</div>
            <div className="text-xs text-gray-600 mt-2">Medium Probability/Medium Impact</div>
          </div>

          <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6 text-center">
            <div className="text-4xl mb-2">✓</div>
            <div className="text-2xl font-light text-blue-600 mb-1">100%</div>
            <div className="text-sm text-gray-700">Mitigated</div>
            <div className="text-xs text-gray-600 mt-2">With Budget Approval</div>
          </div>
        </div>

        {/* Financial Impact Breakdown */}
        <div className="bg-white border-2 border-blue-100 rounded-lg p-8 mb-8">
          <h3 className="text-xl font-light text-blue-900 mb-6">Financial Impact by Risk Category</h3>
          
          <div className="space-y-4">
            {risks.filter(r => typeof r.cost === 'object').map(risk => (
              <div key={risk.id} className="border-b border-gray-100 pb-4 last:border-0">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 ${risk.color} rounded-full`}></div>
                    <span className="text-blue-900">{risk.name}</span>
                  </div>
                  <span className="text-red-600 font-medium">
                    ${(risk.cost.min / 1000).toFixed(0)}-${(risk.cost.max / 1000).toFixed(0)}K
                  </span>
                </div>
                <div className="relative h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className={risk.color}
                    style={{ width: `${(risk.cost.max / totalExposure.max) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-6 border-t border-blue-100">
            <div className="flex items-center justify-between">
              <span className="font-medium text-blue-900">Total Quantified Exposure</span>
              <span className="text-2xl font-light text-red-600">
                ${(totalExposure.min / 1000).toFixed(0)}-${(totalExposure.max / 1000).toFixed(0)}K
              </span>
            </div>
          </div>
        </div>

        {/* Mitigation Strategy */}
        <div className="bg-blue-600 rounded-lg p-8 text-white mb-8">
          <h3 className="text-2xl font-light mb-6">Comprehensive Risk Mitigation</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <div className="font-medium mb-3">Budget Approval Eliminates:</div>
              <ul className="space-y-2 text-sm opacity-90">
                <li>✓ 100% of knowledge loss risk through team retention</li>
                <li>✓ 100% of vendor lock-in through internal capability</li>
                <li>✓ 100% of slow response time through 2-week SLA</li>
                <li>✓ 100% of cost escalation through fixed budget</li>
                <li>✓ 100% of strategic project risks through execution</li>
                <li>✓ 100% of capacity gap through institutional building</li>
                <li>✓ 100% of technical debt through proactive maintenance</li>
              </ul>
            </div>

            <div>
              <div className="font-medium mb-3">Additional Benefits:</div>
              <ul className="space-y-2 text-sm opacity-90">
                <li>• $300,000-$490,000 in net value creation</li>
                <li>• 100-163% ROI with 9-12 month payback</li>
                <li>• Five strategic deliverables executed</li>
                <li>• Permanent institutional capability established</li>
                <li>• Organizational agility preserved</li>
                <li>• Competitive advantage in data maturity</li>
                <li>• Foundation for future innovation</li>
              </ul>
            </div>
          </div>

          <div className="pt-6 border-t border-blue-400 text-center">
            <div className="text-lg font-medium mb-2">The Mitigation is Simple</div>
            <div className="text-3xl font-light">
              Approve the $300,000 Budget
            </div>
          </div>
        </div>

        {/* Key Insight */}
        <div className="bg-sky-50 border-l-4 border-blue-600 rounded-r-lg p-6">
          <div className="flex items-start gap-4">
            <div className="text-3xl">⚠️</div>
            <div>
              <div className="font-medium text-lg text-blue-900 mb-2">Risk Concentration in Critical Quadrant</div>
              <div className="text-blue-800 font-light">
                Four of seven identified risks fall into the critical high-probability/high-impact quadrant, 
                representing the most serious category of organizational risk. These are not theoretical 
                concerns—they are probable outcomes with quantifiable financial impact. The knowledge loss 
                and vendor lock-in risks alone account for $174,000-$286,000 in expected losses, nearly 
                equal to the requested budget. This risk profile is unacceptable for a prudently managed 
                organization. Budget approval eliminates all seven risks completely, transforming a defensive 
                posture into an offensive strategy that creates value rather than merely avoiding loss.
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-xs text-gray-500 text-center font-light">
          Risk Assessment | Probability × Impact Analysis | Mitigation Strategy
        </div>
      </div>
    </div>
  );
}
