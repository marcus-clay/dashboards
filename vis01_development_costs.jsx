import React from 'react';

export default function DevelopmentCostsComparison() {
  const metrics = {
    internal: {
      totalCost: { min: 150000, max: 200000 },
      costPerDashboard: { min: 15000, max: 20000 },
      avgDeliveryTime: 2.4,
      dashboards: 10
    },
    external: {
      totalCost: { min: 800000, max: 1000000 },
      costPerDashboard: 100000,
      avgDeliveryTime: 10,
      dashboards: 10
    }
  };

  const savings = {
    min: metrics.external.totalCost.min - metrics.internal.totalCost.max,
    max: metrics.external.totalCost.max - metrics.internal.totalCost.min
  };

  const speedMultiplier = (metrics.external.avgDeliveryTime / metrics.internal.avgDeliveryTime).toFixed(0);
  const costMultiplier = (metrics.external.costPerDashboard / metrics.internal.costPerDashboard.max).toFixed(0);

  return (
    <div className="min-h-screen bg-white p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-2 h-8 bg-blue-600"></div>
            <h1 className="text-3xl font-light text-blue-900">Development Costs: Internal vs External</h1>
          </div>
          <p className="text-lg text-blue-800 font-light ml-5">
            Proven Performance Track Record (2023-2025)
          </p>
          <p className="text-sm text-gray-600 mt-2 ml-5 max-w-4xl">
            Over 24 months, internal capacity delivered 10 enterprise dashboards at 500-800% lower cost 
            and 317% faster than external alternatives. This analysis compares actual delivered costs 
            against documented market rates for equivalent deliverables.
          </p>
        </div>

        {/* Main Comparison Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Internal */}
          <div className="bg-blue-600 rounded-lg p-8 text-white">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-light">Internal Capacity</h2>
              <div className="text-3xl">🏢</div>
            </div>
            
            <div className="space-y-6">
              <div>
                <div className="text-sm opacity-90 mb-1">Total Investment (24 months)</div>
                <div className="text-4xl font-light">
                  ${(metrics.internal.totalCost.min / 1000).toFixed(0)}-{(metrics.internal.totalCost.max / 1000).toFixed(0)}K
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-blue-400">
                <div>
                  <div className="text-sm opacity-90 mb-1">Cost per Dashboard</div>
                  <div className="text-2xl font-light">
                    ${(metrics.internal.costPerDashboard.min / 1000).toFixed(0)}-{(metrics.internal.costPerDashboard.max / 1000).toFixed(0)}K
                  </div>
                </div>
                <div>
                  <div className="text-sm opacity-90 mb-1">Avg Delivery Time</div>
                  <div className="text-2xl font-light">{metrics.internal.avgDeliveryTime} months</div>
                </div>
              </div>

              <div className="pt-4 border-t border-blue-400">
                <div className="text-sm opacity-90 mb-1">Dashboards Delivered</div>
                <div className="text-2xl font-light">{metrics.internal.dashboards} enterprise-grade</div>
              </div>

              <div className="pt-4 border-t border-blue-400">
                <div className="text-sm opacity-90 mb-2">Additional Benefits</div>
                <ul className="space-y-1 text-sm">
                  <li>✓ 60 country offices supported</li>
                  <li>✓ 100+ staff trained</li>
                  <li>✓ Institutional knowledge retained</li>
                  <li>✓ 2-week response time</li>
                </ul>
              </div>
            </div>
          </div>

          {/* External */}
          <div className="bg-sky-50 rounded-lg p-8 border-2 border-blue-200">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-light text-blue-900">External Alternative</h2>
              <div className="text-3xl">🏭</div>
            </div>
            
            <div className="space-y-6">
              <div>
                <div className="text-sm text-blue-700 mb-1">Estimated Cost (24 months)</div>
                <div className="text-4xl font-light text-blue-900">
                  ${(metrics.external.totalCost.min / 1000).toFixed(0)}-{(metrics.external.totalCost.max / 1000).toFixed(0)}K
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-blue-200">
                <div>
                  <div className="text-sm text-blue-700 mb-1">Cost per Dashboard</div>
                  <div className="text-2xl font-light text-blue-900">
                    ${(metrics.external.costPerDashboard / 1000).toFixed(0)}K+
                  </div>
                </div>
                <div>
                  <div className="text-sm text-blue-700 mb-1">Avg Delivery Time</div>
                  <div className="text-2xl font-light text-blue-900">{metrics.external.avgDeliveryTime}+ months</div>
                </div>
              </div>

              <div className="pt-4 border-t border-blue-200">
                <div className="text-sm text-blue-700 mb-1">Dashboards Delivered</div>
                <div className="text-2xl font-light text-blue-900">{metrics.external.dashboards} estimated</div>
              </div>

              <div className="pt-4 border-t border-blue-200">
                <div className="text-sm text-blue-700 mb-2">Additional Considerations</div>
                <ul className="space-y-1 text-sm text-blue-800">
                  <li>• Vendor lock-in risk</li>
                  <li>• Knowledge transfer required</li>
                  <li>• 3-6 month procurement cycles</li>
                  <li>• Limited institutional learning</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Cost Efficiency Visualization */}
        <div className="bg-white border-2 border-blue-100 rounded-lg p-8 mb-8">
          <h3 className="text-xl font-light text-blue-900 mb-6">Cost Efficiency Analysis</h3>
          
          <div className="space-y-8">
            {/* Total Cost Comparison */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-blue-900">Total Development Cost</span>
                <span className="text-sm text-gray-600">10 Dashboards, 24 Months</span>
              </div>
              <div className="relative">
                <div className="flex items-end gap-4 h-48">
                  {/* Internal Bar */}
                  <div className="flex-1 flex flex-col justify-end">
                    <div className="bg-blue-600 rounded-t-lg p-4 text-white text-center relative">
                      <div className="text-2xl font-light mb-1">
                        ${(metrics.internal.totalCost.max / 1000).toFixed(0)}K
                      </div>
                      <div className="text-xs opacity-90">Internal</div>
                      <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-blue-900 text-white px-3 py-1 rounded text-xs whitespace-nowrap">
                        Base Case
                      </div>
                    </div>
                  </div>
                  
                  {/* External Bar */}
                  <div className="flex-1 flex flex-col justify-end">
                    <div className="bg-sky-100 border-2 border-blue-300 rounded-t-lg p-4 text-blue-900 text-center relative h-full flex flex-col justify-end">
                      <div className="text-2xl font-light mb-1">
                        ${(metrics.external.totalCost.min / 1000).toFixed(0)}K+
                      </div>
                      <div className="text-xs">External</div>
                      <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-red-600 text-white px-3 py-1 rounded text-xs whitespace-nowrap">
                        {costMultiplier}× Higher Cost
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Speed Comparison */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-blue-900">Average Delivery Speed</span>
                <span className="text-sm text-gray-600">Per Dashboard</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-600 rounded-lg p-6 text-white text-center">
                  <div className="text-4xl font-light mb-2">{metrics.internal.avgDeliveryTime}</div>
                  <div className="text-sm opacity-90">months (internal)</div>
                </div>
                <div className="bg-sky-50 border-2 border-blue-200 rounded-lg p-6 text-center">
                  <div className="text-4xl font-light text-blue-900 mb-2">{metrics.external.avgDeliveryTime}+</div>
                  <div className="text-sm text-blue-700">months (external)</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Savings Highlight */}
        <div className="bg-blue-900 rounded-lg p-8 text-white">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-sm font-light opacity-90 mb-2">Total Savings Realized</div>
              <div className="text-4xl font-light mb-1">
                ${(savings.min / 1000).toFixed(0)}-{(savings.max / 1000).toFixed(0)}K
              </div>
              <div className="text-xs opacity-75">vs. external development</div>
            </div>
            <div className="text-center">
              <div className="text-sm font-light opacity-90 mb-2">Cost Efficiency</div>
              <div className="text-4xl font-light mb-1">500-800%</div>
              <div className="text-xs opacity-75">more cost-effective</div>
            </div>
            <div className="text-center">
              <div className="text-sm font-light opacity-90 mb-2">Speed Advantage</div>
              <div className="text-4xl font-light mb-1">317%</div>
              <div className="text-xs opacity-75">faster delivery</div>
            </div>
          </div>
        </div>

        {/* Key Insight */}
        <div className="mt-8 bg-sky-50 border-l-4 border-blue-600 rounded-r-lg p-6">
          <div className="flex items-start gap-4">
            <div className="text-3xl">📊</div>
            <div>
              <div className="font-medium text-lg text-blue-900 mb-2">Track Record Validation</div>
              <div className="text-blue-800 font-light">
                This is not a projection—it's documented performance. Over 24 months, internal capacity 
                delivered 10 production dashboards serving 60 country offices at 15-20% of external market 
                rates, with delivery speeds 4× faster than vendor alternatives. The team's efficiency 
                improved with each dashboard, demonstrating sustainable operational maturity.
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-xs text-gray-500 text-center font-light">
          Historical Performance Analysis | 2023-2025 Actuals | Market Rates Documented
        </div>
      </div>
    </div>
  );
}
