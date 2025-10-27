import React from 'react';

export default function TotalValueScale() {
  const investment = 300000;
  const externalValue = { min: 600000, max: 790000 };
  const netValue = { min: 300000, max: 490000 };
  const roi = { min: 100, max: 163 };

  const deliverables = [
    { name: 'Dashboard Maintenance', value: { min: 360000, max: 440000 }, color: 'bg-blue-500' },
    { name: 'CMS Deployment', value: { min: 60000, max: 80000 }, color: 'bg-blue-400' },
    { name: 'AI/Analytics Embedding', value: { min: 100000, max: 150000 }, color: 'bg-blue-600' },
    { name: 'Enterprise Deployment', value: { min: 80000, max: 120000 }, color: 'bg-blue-300' },
    { name: 'Capacity Building', value: 'Immeasurable', color: 'bg-sky-100' }
  ];

  return (
    <div className="min-h-screen bg-white p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-2 h-8 bg-blue-600"></div>
            <h1 className="text-3xl font-light text-blue-900">Total Value Scale</h1>
          </div>
          <p className="text-lg text-blue-800 font-light ml-5">
            Strategic Investment Analysis: Internal Capacity vs. External Market Equivalence
          </p>
          <p className="text-sm text-gray-600 mt-2 ml-5 max-w-4xl">
            This visualization demonstrates the economic efficiency of internal data analytics capacity. 
            A $300,000 investment generates capabilities valued at $600,000-$790,000 in the external market, 
            delivering 100-163% ROI while building irreplaceable institutional knowledge.
          </p>
        </div>

        {/* Main Comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Investment */}
          <div className="bg-blue-600 rounded-lg p-8 text-white">
            <div className="text-sm font-light mb-2 opacity-90">INTERNAL INVESTMENT</div>
            <div className="text-5xl font-light mb-4">${(investment / 1000).toFixed(0)}K</div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between border-t border-blue-400 pt-2">
                <span className="opacity-90">Duration</span>
                <span className="font-medium">24 months</span>
              </div>
              <div className="flex justify-between border-t border-blue-400 pt-2">
                <span className="opacity-90">Resources</span>
                <span className="font-medium">2 Data Scientists</span>
              </div>
              <div className="flex justify-between border-t border-blue-400 pt-2">
                <span className="opacity-90">Deliverables</span>
                <span className="font-medium">5 Strategic Outcomes</span>
              </div>
            </div>
          </div>

          {/* Value Created */}
          <div className="bg-sky-50 rounded-lg p-8 border-2 border-blue-200">
            <div className="text-sm font-light mb-2 text-blue-900">VALUE CREATED</div>
            <div className="text-5xl font-light mb-4 text-blue-900">
              ${(externalValue.min / 1000).toFixed(0)}-{(externalValue.max / 1000).toFixed(0)}K
            </div>
            <div className="space-y-2 text-sm text-blue-800">
              <div className="flex justify-between border-t border-blue-200 pt-2">
                <span>Net Value</span>
                <span className="font-medium">${(netValue.min / 1000).toFixed(0)}-{(netValue.max / 1000).toFixed(0)}K</span>
              </div>
              <div className="flex justify-between border-t border-blue-200 pt-2">
                <span>Return on Investment</span>
                <span className="font-medium">{roi.min}-{roi.max}%</span>
              </div>
              <div className="flex justify-between border-t border-blue-200 pt-2">
                <span>Payback Period</span>
                <span className="font-medium">9-12 months</span>
              </div>
            </div>
          </div>

          {/* External Equivalent */}
          <div className="bg-blue-900 rounded-lg p-8 text-white">
            <div className="text-sm font-light mb-2 opacity-90">EXTERNAL EQUIVALENT</div>
            <div className="text-5xl font-light mb-4">${(externalValue.min / 1000).toFixed(0)}-{(externalValue.max / 1000).toFixed(0)}K</div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between border-t border-blue-700 pt-2">
                <span className="opacity-90">Market Rate</span>
                <span className="font-medium">Documented</span>
              </div>
              <div className="flex justify-between border-t border-blue-700 pt-2">
                <span className="opacity-90">Capacity Building</span>
                <span className="font-medium">Not Included</span>
              </div>
              <div className="flex justify-between border-t border-blue-700 pt-2">
                <span className="opacity-90">Premium vs Internal</span>
                <span className="font-medium">200-263%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Value Breakdown */}
        <div className="bg-white border-2 border-blue-100 rounded-lg p-8">
          <h2 className="text-xl font-light text-blue-900 mb-6">Five Strategic Deliverables</h2>
          
          <div className="space-y-4">
            {deliverables.map((item, index) => (
              <div key={index} className="group">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="text-2xl font-light text-blue-400">{index + 1}</div>
                    <span className="text-blue-900 font-light">{item.name}</span>
                  </div>
                  <span className="text-blue-600 font-medium">
                    {typeof item.value === 'object' 
                      ? `$${(item.value.min / 1000).toFixed(0)}-${(item.value.max / 1000).toFixed(0)}K`
                      : item.value
                    }
                  </span>
                </div>
                
                {typeof item.value === 'object' && (
                  <div className="relative h-12 bg-sky-50 rounded overflow-hidden">
                    <div 
                      className={`absolute left-0 top-0 h-full ${item.color} transition-all duration-500 group-hover:opacity-80`}
                      style={{ width: `${(item.value.max / externalValue.max) * 100}%` }}
                    />
                    <div className="absolute inset-0 flex items-center justify-end pr-4">
                      <span className="text-xs text-blue-900 font-medium">
                        {((item.value.max / externalValue.max) * 100).toFixed(1)}% of total value
                      </span>
                    </div>
                  </div>
                )}
                
                {typeof item.value === 'string' && (
                  <div className="relative h-12 bg-gradient-to-r from-sky-100 to-blue-50 rounded border-2 border-dashed border-blue-300 flex items-center justify-center">
                    <span className="text-sm text-blue-700 font-medium">Institutional Asset - Cannot Be Purchased Externally</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Key Insight */}
        <div className="mt-8 bg-blue-600 rounded-lg p-6 text-white">
          <div className="flex items-start gap-4">
            <div className="text-4xl">💡</div>
            <div>
              <div className="font-medium text-lg mb-2">Executive Insight</div>
              <div className="text-blue-100 font-light">
                Every dollar invested internally generates $2.00-$2.63 in external market value. 
                This 100-163% ROI is achieved while retaining full operational control, building institutional capacity, 
                and eliminating vendor dependencies—advantages that cannot be quantified in the external comparison.
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-xs text-gray-500 text-center font-light">
          Data Analytics Capacity Retention | Executive Brief | Prepared October 27, 2025
        </div>
      </div>
    </div>
  );
}
