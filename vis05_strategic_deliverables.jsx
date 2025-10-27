import React, { useState } from 'react';

export default function FiveStrategicDeliverables() {
  const [selectedDeliverable, setSelectedDeliverable] = useState(null);

  const deliverables = [
    {
      id: 1,
      name: 'Dashboard Maintenance',
      externalValue: { min: 360000, max: 440000 },
      description: 'Ongoing support for 10 production dashboards serving 60 country offices',
      details: [
        'Daily monitoring and uptime management',
        'Bug fixes and performance optimization',
        'User support and training',
        'Data pipeline maintenance',
        'Security updates and compliance'
      ],
      impact: 'Critical operational continuity',
      color: 'bg-blue-600',
      borderColor: 'border-blue-600',
      icon: '🔧'
    },
    {
      id: 2,
      name: 'CMS Deployment',
      externalValue: { min: 60000, max: 80000 },
      description: 'Content Management System integration with enterprise analytics',
      details: [
        'SharePoint/Confluence integration',
        'Automated content analytics',
        'User engagement tracking',
        'Content performance dashboards',
        'Strategic communication insights'
      ],
      impact: 'Enhanced organizational communication',
      color: 'bg-blue-500',
      borderColor: 'border-blue-500',
      icon: '📄'
    },
    {
      id: 3,
      name: 'AI/Analytics Embedding',
      externalValue: { min: 100000, max: 150000 },
      description: 'Machine learning and predictive analytics capabilities',
      details: [
        'Predictive modeling for resource allocation',
        'Anomaly detection in operational data',
        'Natural language processing for reports',
        'Automated insight generation',
        'Custom AI model development'
      ],
      impact: 'Predictive decision-making capability',
      color: 'bg-blue-700',
      borderColor: 'border-blue-700',
      icon: '🤖'
    },
    {
      id: 4,
      name: 'Enterprise Deployment',
      externalValue: { min: 80000, max: 120000 },
      description: 'Organization-wide analytics expansion across departments',
      details: [
        'Finance department dashboards',
        'Operations analytics suite',
        'Programme monitoring tools',
        'Cross-departmental data integration',
        'Executive reporting standardization'
      ],
      impact: 'Organization-wide data maturity',
      color: 'bg-blue-400',
      borderColor: 'border-blue-400',
      icon: '🏢'
    },
    {
      id: 5,
      name: 'Capacity Building',
      externalValue: 'Not Offered Externally',
      description: 'Institutional knowledge development and staff empowerment',
      details: [
        '100+ staff trained in analytics tools',
        '20+ power users developed',
        '2 data scientists retained',
        'Institutional memory preservation',
        'Self-sufficiency in data analytics'
      ],
      impact: 'Irreplaceable institutional asset',
      color: 'bg-sky-100',
      borderColor: 'border-blue-300',
      textColor: 'text-blue-900',
      icon: '🎓'
    }
  ];

  const totalInvestment = 300000;
  const totalExternalValue = { 
    min: 600000, 
    max: 790000 
  };

  const calculatePercentage = (value) => {
    if (typeof value === 'object') {
      return ((value.max / totalExternalValue.max) * 100).toFixed(1);
    }
    return 0;
  };

  return (
    <div className="min-h-screen bg-white p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-2 h-8 bg-blue-600"></div>
            <h1 className="text-3xl font-light text-blue-900">Five Strategic Deliverables</h1>
          </div>
          <p className="text-lg text-blue-800 font-light ml-5">
            Future Value Proposition: $300K Investment Enables $600-790K in Capabilities
          </p>
          <p className="text-sm text-gray-600 mt-2 ml-5 max-w-4xl">
            The requested two-year budget enables five distinct strategic outcomes. Each deliverable 
            is valued against documented external market rates, with the fifth deliverable—capacity 
            building—representing an institutional asset that cannot be purchased from external vendors.
          </p>
        </div>

        {/* Investment Overview */}
        <div className="bg-blue-600 rounded-lg p-8 text-white mb-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-sm font-light opacity-90 mb-2">Investment Required</div>
              <div className="text-5xl font-light mb-1">${(totalInvestment / 1000).toFixed(0)}K</div>
              <div className="text-xs opacity-75">24-month budget</div>
            </div>
            <div className="text-center">
              <div className="text-sm font-light opacity-90 mb-2">External Equivalent</div>
              <div className="text-5xl font-light mb-1">
                ${(totalExternalValue.min / 1000).toFixed(0)}-{(totalExternalValue.max / 1000).toFixed(0)}K
              </div>
              <div className="text-xs opacity-75">market valuation</div>
            </div>
            <div className="text-center">
              <div className="text-sm font-light opacity-90 mb-2">Value Multiplier</div>
              <div className="text-5xl font-light mb-1">2.0-2.6×</div>
              <div className="text-xs opacity-75">return on investment</div>
            </div>
          </div>
        </div>

        {/* Deliverables Grid */}
        <div className="space-y-6 mb-12">
          {deliverables.map((deliverable) => (
            <div 
              key={deliverable.id}
              className={`bg-white border-2 ${selectedDeliverable === deliverable.id ? deliverable.borderColor : 'border-blue-100'} rounded-lg overflow-hidden transition-all duration-300 hover:border-blue-300 cursor-pointer`}
              onClick={() => setSelectedDeliverable(selectedDeliverable === deliverable.id ? null : deliverable.id)}
            >
              <div className="flex flex-col lg:flex-row">
                {/* Left: Summary */}
                <div className={`lg:w-1/3 ${deliverable.color} ${deliverable.textColor || 'text-white'} p-8`}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="text-4xl">{deliverable.icon}</div>
                    <div className="text-3xl font-light">#{deliverable.id}</div>
                  </div>
                  <h3 className="text-2xl font-light mb-3">{deliverable.name}</h3>
                  <div className={`text-4xl font-light mb-2 ${deliverable.textColor || 'text-white'}`}>
                    {typeof deliverable.externalValue === 'object' 
                      ? `$${(deliverable.externalValue.min / 1000).toFixed(0)}-${(deliverable.externalValue.max / 1000).toFixed(0)}K`
                      : deliverable.externalValue
                    }
                  </div>
                  <div className={`text-sm ${deliverable.textColor ? 'opacity-70' : 'opacity-90'}`}>
                    external market value
                  </div>
                </div>

                {/* Right: Details */}
                <div className="lg:w-2/3 p-8">
                  <p className="text-blue-900 mb-4">{deliverable.description}</p>
                  
                  {/* Value Bar */}
                  {typeof deliverable.externalValue === 'object' && (
                    <div className="mb-6">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600">Percentage of Total Value</span>
                        <span className="text-sm font-medium text-blue-600">
                          {calculatePercentage(deliverable.externalValue)}%
                        </span>
                      </div>
                      <div className="relative h-3 bg-gray-100 rounded-full overflow-hidden">
                        <div 
                          className={deliverable.color}
                          style={{ width: `${calculatePercentage(deliverable.externalValue)}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Impact Badge */}
                  <div className="mb-4">
                    <span className="inline-block bg-sky-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium">
                      {deliverable.impact}
                    </span>
                  </div>

                  {/* Expandable Details */}
                  {selectedDeliverable === deliverable.id && (
                    <div className="mt-6 pt-6 border-t border-blue-100 animate-fade-in">
                      <div className="font-medium text-blue-900 mb-3">Scope of Work</div>
                      <ul className="space-y-2">
                        {deliverable.details.map((detail, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-blue-800">
                            <span className="text-blue-400 mt-1">•</span>
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Click Hint */}
                  <div className="mt-4 text-xs text-gray-500">
                    {selectedDeliverable === deliverable.id ? '▼ Click to collapse' : '▶ Click to expand scope details'}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Value Cascade Visualization */}
        <div className="bg-white border-2 border-blue-100 rounded-lg p-8 mb-8">
          <h3 className="text-xl font-light text-blue-900 mb-6">Value Cascade Analysis</h3>
          
          <div className="relative">
            {/* Investment to Value Flow */}
            <div className="flex items-center justify-between mb-8">
              <div className="text-center flex-1">
                <div className="bg-blue-900 rounded-lg p-6 inline-block">
                  <div className="text-white text-sm mb-2">Investment</div>
                  <div className="text-white text-3xl font-light">${(totalInvestment / 1000).toFixed(0)}K</div>
                </div>
              </div>
              
              <div className="flex-1 flex items-center justify-center">
                <div className="text-4xl text-blue-400">→</div>
              </div>
              
              <div className="text-center flex-1">
                <div className="bg-blue-600 rounded-lg p-6 inline-block">
                  <div className="text-white text-sm mb-2">5 Deliverables</div>
                  <div className="text-white text-3xl font-light">
                    ${(totalExternalValue.min / 1000).toFixed(0)}-{(totalExternalValue.max / 1000).toFixed(0)}K
                  </div>
                </div>
              </div>
              
              <div className="flex-1 flex items-center justify-center">
                <div className="text-4xl text-blue-400">→</div>
              </div>
              
              <div className="text-center flex-1">
                <div className="bg-sky-100 border-2 border-blue-600 rounded-lg p-6 inline-block">
                  <div className="text-blue-900 text-sm mb-2">Net Value</div>
                  <div className="text-blue-900 text-3xl font-light">
                    +${((totalExternalValue.min - totalInvestment) / 1000).toFixed(0)}-{((totalExternalValue.max - totalInvestment) / 1000).toFixed(0)}K
                  </div>
                </div>
              </div>
            </div>

            {/* Stacked Value Breakdown */}
            <div className="space-y-2">
              {deliverables.slice(0, 4).map((deliverable) => (
                <div key={deliverable.id} className="flex items-center gap-4">
                  <div className="w-40 text-sm text-blue-900 text-right">
                    {deliverable.name}
                  </div>
                  <div className="flex-1 relative h-10 bg-gray-50 rounded overflow-hidden">
                    <div 
                      className={`absolute left-0 top-0 h-full ${deliverable.color} flex items-center px-4`}
                      style={{ width: `${calculatePercentage(deliverable.externalValue)}%` }}
                    >
                      <span className={`text-sm font-medium ${deliverable.textColor || 'text-white'}`}>
                        ${(deliverable.externalValue.max / 1000).toFixed(0)}K
                      </span>
                    </div>
                  </div>
                </div>
              ))}
              {/* Capacity Building - Special Treatment */}
              <div className="flex items-center gap-4">
                <div className="w-40 text-sm text-blue-900 text-right">
                  Capacity Building
                </div>
                <div className="flex-1 relative h-10 bg-gradient-to-r from-sky-100 to-blue-50 rounded border-2 border-dashed border-blue-300 flex items-center justify-center">
                  <span className="text-sm font-medium text-blue-700">
                    Institutional Asset • Immeasurable Value
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Comparative Advantage */}
        <div className="bg-blue-900 rounded-lg p-8 text-white mb-8">
          <h3 className="text-2xl font-light mb-6">Why Internal Capacity Delivers Superior Value</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="text-lg font-medium mb-3">Internal Approach</div>
              <ul className="space-y-2 text-sm opacity-90">
                <li className="flex items-start gap-2">
                  <span>✓</span>
                  <span>All 5 deliverables included in single investment</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>✓</span>
                  <span>Capacity building creates permanent institutional asset</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>✓</span>
                  <span>Rapid iteration and immediate response (2 weeks)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>✓</span>
                  <span>Knowledge retention and continuous learning</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>✓</span>
                  <span>No vendor dependencies or contract negotiations</span>
                </li>
              </ul>
            </div>
            
            <div>
              <div className="text-lg font-medium mb-3">External Alternative</div>
              <ul className="space-y-2 text-sm opacity-90">
                <li className="flex items-start gap-2">
                  <span>×</span>
                  <span>Each deliverable requires separate procurement</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>×</span>
                  <span>Capacity building not offered by vendors</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>×</span>
                  <span>3-6 month procurement and delivery cycles</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>×</span>
                  <span>Knowledge walks out the door at contract end</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>×</span>
                  <span>Vendor lock-in and dependency risks</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Key Insight */}
        <div className="bg-sky-50 border-l-4 border-blue-600 rounded-r-lg p-6">
          <div className="flex items-start gap-4">
            <div className="text-3xl">💎</div>
            <div>
              <div className="font-medium text-lg text-blue-900 mb-2">Strategic Value Beyond Economics</div>
              <div className="text-blue-800 font-light">
                While the financial analysis demonstrates 100-163% ROI, the strategic value extends beyond 
                quantifiable metrics. Internal capacity enables organizational agility, eliminates procurement 
                friction, preserves institutional memory, and builds a foundation for data-driven decision-making 
                that compounds in value over time. The fifth deliverable—capacity building—represents an 
                irreplaceable asset that fundamentally cannot be purchased from external vendors, regardless 
                of budget.
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-xs text-gray-500 text-center font-light">
          Strategic Deliverables Analysis | External Market Valuation | 24-Month Horizon
        </div>
      </div>
    </div>
  );
}
