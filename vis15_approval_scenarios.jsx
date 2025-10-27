import React, { useState } from 'react';

export default function ApprovalScenarios() {
  const [activeScenario, setActiveScenario] = useState('approval');

  const approvalScenario = {
    investment: 300000,
    valueCreated: { min: 600000, max: 790000 },
    netValue: { min: 300000, max: 490000 },
    roi: { min: 100, max: 163 },
    payback: '9-12 months',
    outcomes: [
      { label: 'Dashboard Maintenance', value: 'Sustained', icon: '✓', positive: true },
      { label: 'Strategic Expansion', value: '5 Deliverables', icon: '✓', positive: true },
      { label: 'Institutional Capacity', value: 'Built', icon: '✓', positive: true },
      { label: 'Vendor Independence', value: 'Maintained', icon: '✓', positive: true },
      { label: 'Response Time', value: '2 weeks', icon: '✓', positive: true }
    ]
  };

  const refusalScenario = {
    knowledgeLoss: { min: 120000, max: 160000 },
    higherCosts: { min: 54000, max: 126000 },
    lostOpportunities: { min: 210000, max: 343000 },
    totalLoss: { min: 429000, max: 689000 },
    outcomes: [
      { label: 'Dashboard Maintenance', value: 'External Dependency', icon: '×', positive: false },
      { label: 'Strategic Expansion', value: 'Blocked', icon: '×', positive: false },
      { label: 'Institutional Knowledge', value: 'Lost', icon: '×', positive: false },
      { label: 'Vendor Lock-in', value: 'High Risk', icon: '×', positive: false },
      { label: 'Response Time', value: '3-6 months', icon: '×', positive: false }
    ]
  };

  return (
    <div className="min-h-screen bg-white p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-2 h-8 bg-blue-600"></div>
            <h1 className="text-3xl font-light text-blue-900">Decision Impact Analysis</h1>
          </div>
          <p className="text-lg text-blue-800 font-light ml-5">
            Comparative Scenarios: Budget Approval vs. Budget Refusal
          </p>
          <p className="text-sm text-gray-600 mt-2 ml-5 max-w-4xl">
            This analysis models the two decision paths available to leadership. Budget approval creates 
            $300,000-$490,000 in net value while building strategic capability. Budget refusal triggers 
            cascading losses totaling $429,000-$689,000 through knowledge attrition, increased external 
            costs, and foregone strategic opportunities. The financial contrast is stark: invest $300,000 
            to gain $300,000-$490,000, or decline and lose $429,000-$689,000.
          </p>
        </div>

        {/* Scenario Selector */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setActiveScenario('approval')}
            className={`flex-1 py-4 px-6 rounded-lg font-medium transition-all ${
              activeScenario === 'approval'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <div className="text-3xl mb-2">✓</div>
            <div className="text-lg">Approval Scenario</div>
            <div className="text-sm opacity-90 mt-1">Investment Path</div>
          </button>
          
          <button
            onClick={() => setActiveScenario('refusal')}
            className={`flex-1 py-4 px-6 rounded-lg font-medium transition-all ${
              activeScenario === 'refusal'
                ? 'bg-red-600 text-white shadow-lg'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <div className="text-3xl mb-2">×</div>
            <div className="text-lg">Refusal Scenario</div>
            <div className="text-sm opacity-90 mt-1">Status Quo Path</div>
          </button>
        </div>

        {/* Approval Scenario */}
        {activeScenario === 'approval' && (
          <div className="animate-fade-in">
            {/* Financial Overview */}
            <div className="bg-blue-600 rounded-lg p-8 text-white mb-8">
              <h2 className="text-2xl font-light mb-6">Budget Approval: Value Creation Path</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                <div className="text-center">
                  <div className="text-sm font-light opacity-90 mb-2">Investment</div>
                  <div className="text-4xl font-light mb-1">
                    ${(approvalScenario.investment / 1000).toFixed(0)}K
                  </div>
                  <div className="text-xs opacity-75">24 months</div>
                </div>
                
                <div className="text-center">
                  <div className="text-sm font-light opacity-90 mb-2">Value Created</div>
                  <div className="text-4xl font-light mb-1">
                    ${(approvalScenario.valueCreated.min / 1000).toFixed(0)}-{(approvalScenario.valueCreated.max / 1000).toFixed(0)}K
                  </div>
                  <div className="text-xs opacity-75">external value</div>
                </div>
                
                <div className="text-center">
                  <div className="text-sm font-light opacity-90 mb-2">Net Value</div>
                  <div className="text-4xl font-light mb-1">
                    ${(approvalScenario.netValue.min / 1000).toFixed(0)}-{(approvalScenario.netValue.max / 1000).toFixed(0)}K
                  </div>
                  <div className="text-xs opacity-75">direct gain</div>
                </div>
                
                <div className="text-center">
                  <div className="text-sm font-light opacity-90 mb-2">ROI</div>
                  <div className="text-4xl font-light mb-1">
                    {approvalScenario.roi.min}-{approvalScenario.roi.max}%
                  </div>
                  <div className="text-xs opacity-75">{approvalScenario.payback}</div>
                </div>
              </div>

              <div className="pt-6 border-t border-blue-400">
                <div className="text-center text-sm font-light opacity-90">
                  <div className="mb-2">Financial Outcome</div>
                  <div className="text-3xl font-light">
                    +${(approvalScenario.netValue.min / 1000).toFixed(0)}-{(approvalScenario.netValue.max / 1000).toFixed(0)}K Net Positive Impact
                  </div>
                </div>
              </div>
            </div>

            {/* Outcomes Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {approvalScenario.outcomes.map((outcome, index) => (
                <div key={index} className="bg-sky-50 border-2 border-blue-200 rounded-lg p-6">
                  <div className="flex items-start gap-4">
                    <div className="text-3xl text-blue-600">{outcome.icon}</div>
                    <div className="flex-1">
                      <div className="font-medium text-blue-900 mb-1">{outcome.label}</div>
                      <div className="text-blue-600 font-light">{outcome.value}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Strategic Benefits */}
            <div className="bg-white border-2 border-blue-100 rounded-lg p-8">
              <h3 className="text-xl font-light text-blue-900 mb-6">Strategic Benefits Beyond ROI</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="text-blue-600 mt-1">●</div>
                    <div>
                      <div className="font-medium text-blue-900">Organizational Agility</div>
                      <div className="text-sm text-gray-600">2-week response vs. 3-6 month external procurement</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="text-blue-600 mt-1">●</div>
                    <div>
                      <div className="font-medium text-blue-900">Knowledge Retention</div>
                      <div className="text-sm text-gray-600">100+ staff trained, institutional learning preserved</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="text-blue-600 mt-1">●</div>
                    <div>
                      <div className="font-medium text-blue-900">Innovation Capacity</div>
                      <div className="text-sm text-gray-600">AI/ML capabilities, predictive analytics enabled</div>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="text-blue-600 mt-1">●</div>
                    <div>
                      <div className="font-medium text-blue-900">Vendor Independence</div>
                      <div className="text-sm text-gray-600">Zero external dependencies, full control retained</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="text-blue-600 mt-1">●</div>
                    <div>
                      <div className="font-medium text-blue-900">Scalability Foundation</div>
                      <div className="text-sm text-gray-600">Enterprise-wide expansion capability established</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="text-blue-600 mt-1">●</div>
                    <div>
                      <div className="font-medium text-blue-900">Cost Certainty</div>
                      <div className="text-sm text-gray-600">Fixed budget, no vendor price escalation risk</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Refusal Scenario */}
        {activeScenario === 'refusal' && (
          <div className="animate-fade-in">
            {/* Financial Overview */}
            <div className="bg-red-600 rounded-lg p-8 text-white mb-8">
              <h2 className="text-2xl font-light mb-6">Budget Refusal: Loss Accumulation Path</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                <div className="text-center">
                  <div className="text-sm font-light opacity-90 mb-2">Knowledge Loss</div>
                  <div className="text-4xl font-light mb-1">
                    ${(refusalScenario.knowledgeLoss.min / 1000).toFixed(0)}-{(refusalScenario.knowledgeLoss.max / 1000).toFixed(0)}K
                  </div>
                  <div className="text-xs opacity-75">team departure</div>
                </div>
                
                <div className="text-center">
                  <div className="text-sm font-light opacity-90 mb-2">Higher Costs</div>
                  <div className="text-4xl font-light mb-1">
                    ${(refusalScenario.higherCosts.min / 1000).toFixed(0)}-{(refusalScenario.higherCosts.max / 1000).toFixed(0)}K
                  </div>
                  <div className="text-xs opacity-75">annual increase</div>
                </div>
                
                <div className="text-center">
                  <div className="text-sm font-light opacity-90 mb-2">Lost Opportunities</div>
                  <div className="text-4xl font-light mb-1">
                    ${(refusalScenario.lostOpportunities.min / 1000).toFixed(0)}-{(refusalScenario.lostOpportunities.max / 1000).toFixed(0)}K
                  </div>
                  <div className="text-xs opacity-75">foregone value</div>
                </div>
                
                <div className="text-center">
                  <div className="text-sm font-light opacity-90 mb-2">Total Expected Loss</div>
                  <div className="text-4xl font-light mb-1">
                    ${(refusalScenario.totalLoss.min / 1000).toFixed(0)}-{(refusalScenario.totalLoss.max / 1000).toFixed(0)}K
                  </div>
                  <div className="text-xs opacity-75">24 months</div>
                </div>
              </div>

              <div className="pt-6 border-t border-red-400">
                <div className="text-center text-sm font-light opacity-90">
                  <div className="mb-2">Financial Outcome</div>
                  <div className="text-3xl font-light">
                    −${(refusalScenario.totalLoss.min / 1000).toFixed(0)}-{(refusalScenario.totalLoss.max / 1000).toFixed(0)}K Net Negative Impact
                  </div>
                </div>
              </div>
            </div>

            {/* Loss Breakdown */}
            <div className="bg-white border-2 border-red-200 rounded-lg p-8 mb-8">
              <h3 className="text-xl font-light text-red-900 mb-6">Loss Composition Analysis</h3>
              
              <div className="space-y-6">
                <div className="border-b border-red-100 pb-6">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <div className="font-medium text-red-900">Knowledge Loss</div>
                      <div className="text-sm text-gray-600">Team departure and reconstruction costs</div>
                    </div>
                    <div className="text-2xl font-light text-red-600">
                      ${(refusalScenario.knowledgeLoss.min / 1000).toFixed(0)}-{(refusalScenario.knowledgeLoss.max / 1000).toFixed(0)}K
                    </div>
                  </div>
                  <div className="relative h-3 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className="absolute left-0 top-0 h-full bg-red-600"
                      style={{ width: `${(refusalScenario.knowledgeLoss.max / refusalScenario.totalLoss.max) * 100}%` }}
                    />
                  </div>
                  <div className="mt-2 text-sm text-gray-600">
                    • 2 data scientists seek external opportunities<br/>
                    • Institutional knowledge walks out the door<br/>
                    • 6-12 months to rebuild capability<br/>
                    • Training costs: $40,000-$60,000 per replacement
                  </div>
                </div>

                <div className="border-b border-red-100 pb-6">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <div className="font-medium text-red-900">Higher External Costs</div>
                      <div className="text-sm text-gray-600">Premium over internal capacity</div>
                    </div>
                    <div className="text-2xl font-light text-red-600">
                      ${(refusalScenario.higherCosts.min / 1000).toFixed(0)}-{(refusalScenario.higherCosts.max / 1000).toFixed(0)}K/year
                    </div>
                  </div>
                  <div className="relative h-3 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className="absolute left-0 top-0 h-full bg-red-500"
                      style={{ width: `${(refusalScenario.higherCosts.max / refusalScenario.totalLoss.max) * 100}%` }}
                    />
                  </div>
                  <div className="mt-2 text-sm text-gray-600">
                    • External maintenance: $180,000-$240,000 annually<br/>
                    • Internal cost baseline: $150,000 annually<br/>
                    • Premium: $30,000-$90,000 per year<br/>
                    • Plus procurement overhead and delays
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <div className="font-medium text-red-900">Lost Strategic Opportunities</div>
                      <div className="text-sm text-gray-600">Five deliverables not executed</div>
                    </div>
                    <div className="text-2xl font-light text-red-600">
                      ${(refusalScenario.lostOpportunities.min / 1000).toFixed(0)}-{(refusalScenario.lostOpportunities.max / 1000).toFixed(0)}K
                    </div>
                  </div>
                  <div className="relative h-3 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className="absolute left-0 top-0 h-full bg-red-700"
                      style={{ width: `${(refusalScenario.lostOpportunities.max / refusalScenario.totalLoss.max) * 100}%` }}
                    />
                  </div>
                  <div className="mt-2 text-sm text-gray-600">
                    • CMS deployment: Not executed<br/>
                    • AI/Analytics embedding: Blocked<br/>
                    • Enterprise expansion: Stalled<br/>
                    • Capacity building: Lost permanently
                  </div>
                </div>
              </div>
            </div>

            {/* Negative Outcomes Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {refusalScenario.outcomes.map((outcome, index) => (
                <div key={index} className="bg-red-50 border-2 border-red-200 rounded-lg p-6">
                  <div className="flex items-start gap-4">
                    <div className="text-3xl text-red-600">{outcome.icon}</div>
                    <div className="flex-1">
                      <div className="font-medium text-red-900 mb-1">{outcome.label}</div>
                      <div className="text-red-600 font-light">{outcome.value}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Additional Risks */}
            <div className="bg-white border-2 border-red-100 rounded-lg p-8">
              <h3 className="text-xl font-light text-red-900 mb-6">Cascading Risk Factors</h3>
              
              <div className="space-y-4">
                <div className="bg-red-50 rounded-lg p-4">
                  <div className="font-medium text-red-900 mb-2">⚠️ Vendor Lock-in</div>
                  <div className="text-sm text-gray-700">
                    External dependency creates negotiating disadvantage. Vendors aware of organizational 
                    need can escalate prices 15-25% annually with limited competitive alternatives.
                  </div>
                </div>

                <div className="bg-red-50 rounded-lg p-4">
                  <div className="font-medium text-red-900 mb-2">⚠️ Procurement Delays</div>
                  <div className="text-sm text-gray-700">
                    Each new requirement triggers 3-6 month procurement cycles. Simple dashboard updates 
                    require contract amendments, scope negotiations, and approval workflows.
                  </div>
                </div>

                <div className="bg-red-50 rounded-lg p-4">
                  <div className="font-medium text-red-900 mb-2">⚠️ Opportunity Cost</div>
                  <div className="text-sm text-gray-700">
                    Without internal capacity, the organization cannot pursue emerging analytics opportunities. 
                    AI/ML initiatives, predictive modeling, and advanced analytics remain theoretical.
                  </div>
                </div>

                <div className="bg-red-50 rounded-lg p-4">
                  <div className="font-medium text-red-900 mb-2">⚠️ Staff Morale Impact</div>
                  <div className="text-sm text-gray-700">
                    Visible underinvestment in proven team signals organizational priorities. Risk of 
                    additional departures beyond core data scientists, affecting broader department retention.
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Comparative Summary */}
        <div className="mt-12 bg-white border-2 border-blue-100 rounded-lg p-8">
          <h3 className="text-2xl font-light text-blue-900 mb-8 text-center">Decision Impact Comparison</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Approval Summary */}
            <div className="text-center">
              <div className="bg-blue-600 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-4 text-white text-4xl">
                ✓
              </div>
              <div className="text-xl font-light text-blue-900 mb-2">Approve Budget</div>
              <div className="text-4xl font-light text-blue-600 mb-2">
                +${(approvalScenario.netValue.min / 1000).toFixed(0)}-{(approvalScenario.netValue.max / 1000).toFixed(0)}K
              </div>
              <div className="text-sm text-gray-600 mb-4">Net Value Creation</div>
              <div className="bg-sky-50 rounded-lg p-4 text-left">
                <div className="text-sm text-blue-800 space-y-1">
                  <div>✓ 100-163% ROI</div>
                  <div>✓ 9-12 month payback</div>
                  <div>✓ 5 strategic deliverables</div>
                  <div>✓ Capacity building</div>
                  <div>✓ Vendor independence</div>
                </div>
              </div>
            </div>

            {/* Refusal Summary */}
            <div className="text-center">
              <div className="bg-red-600 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-4 text-white text-4xl">
                ×
              </div>
              <div className="text-xl font-light text-red-900 mb-2">Refuse Budget</div>
              <div className="text-4xl font-light text-red-600 mb-2">
                −${(refusalScenario.totalLoss.min / 1000).toFixed(0)}-{(refusalScenario.totalLoss.max / 1000).toFixed(0)}K
              </div>
              <div className="text-sm text-gray-600 mb-4">Expected Losses</div>
              <div className="bg-red-50 rounded-lg p-4 text-left">
                <div className="text-sm text-red-800 space-y-1">
                  <div>× Knowledge loss: $120-160K</div>
                  <div>× Higher costs: $54-126K/year</div>
                  <div>× Lost opportunities: $210-343K</div>
                  <div>× Vendor lock-in risk</div>
                  <div>× Zero capacity building</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-blue-100 text-center">
            <div className="text-lg font-medium text-blue-900 mb-2">Financial Delta</div>
            <div className="text-5xl font-light text-blue-600 mb-4">
              ${((approvalScenario.netValue.max + refusalScenario.totalLoss.max) / 1000).toFixed(0)}K+
            </div>
            <div className="text-sm text-gray-600">
              Difference between approval outcome and refusal outcome represents the total 
              financial impact of this decision—up to $1.18 million in value swing.
            </div>
          </div>
        </div>

        {/* Key Insight */}
        <div className="mt-8 bg-sky-50 border-l-4 border-blue-600 rounded-r-lg p-6">
          <div className="flex items-start gap-4">
            <div className="text-3xl">⚖️</div>
            <div>
              <div className="font-medium text-lg text-blue-900 mb-2">The Choice: Create Value or Accept Loss</div>
              <div className="text-blue-800 font-light">
                This decision presents a clear binary outcome. Budget approval invests $300,000 to create 
                $300,000-$490,000 in net value while building strategic capacity. Budget refusal accepts 
                $429,000-$689,000 in expected losses through knowledge attrition, cost escalation, and 
                foregone opportunities. The financial arithmetic is unambiguous: approving the budget is 
                $729,000-$1,179,000 more favorable than refusing it. This is not a close call—it is a 
                decisive financial imperative.
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-xs text-gray-500 text-center font-light">
          Scenario Modeling | Conservative Estimates | 24-Month Projection Horizon
        </div>
      </div>
    </div>
  );
}
