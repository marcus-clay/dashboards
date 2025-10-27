import React, { useState } from 'react';

export default function ROICascade() {
  const [showDetails, setShowDetails] = useState(false);

  const investment = 300000;
  const valueCreated = { min: 600000, max: 790000 };
  const netValue = { 
    min: valueCreated.min - investment, 
    max: valueCreated.max - investment 
  };
  const roi = { 
    min: ((netValue.min / investment) * 100).toFixed(0), 
    max: ((netValue.max / investment) * 100).toFixed(0) 
  };
  const paybackMonths = { min: 9, max: 12 };

  const cascadeSteps = [
    {
      label: 'Initial Investment',
      value: investment,
      description: '24-month budget for 2 data scientists',
      type: 'investment',
      color: 'bg-blue-900',
      textColor: 'text-white'
    },
    {
      label: 'Value Created',
      value: valueCreated,
      description: '5 strategic deliverables at external market rates',
      type: 'addition',
      color: 'bg-blue-600',
      textColor: 'text-white'
    },
    {
      label: 'Net Value',
      value: netValue,
      description: 'Value created minus investment',
      type: 'result',
      color: 'bg-sky-100',
      textColor: 'text-blue-900',
      border: 'border-2 border-blue-600'
    },
    {
      label: 'Return on Investment',
      value: roi,
      description: 'Percentage return on initial capital',
      type: 'roi',
      color: 'bg-blue-600',
      textColor: 'text-white'
    }
  ];

  const valueBreakdown = [
    { name: 'Dashboard Maintenance', value: { min: 360000, max: 440000 } },
    { name: 'CMS Deployment', value: { min: 60000, max: 80000 } },
    { name: 'AI/Analytics', value: { min: 100000, max: 150000 } },
    { name: 'Enterprise Scale', value: { min: 80000, max: 120000 } },
    { name: 'Capacity Building', value: 'Immeasurable' }
  ];

  const monthlyBreakdown = [
    { month: 3, accumulated: 0, label: 'Q1' },
    { month: 6, accumulated: 150000, label: 'Q2' },
    { month: 9, accumulated: 300000, label: 'Q3 - Payback' },
    { month: 12, accumulated: 450000, label: 'Year 1' },
    { month: 18, accumulated: 600000, label: 'Q2 Y2' },
    { month: 24, accumulated: 790000, label: 'Project End' }
  ];

  return (
    <div className="min-h-screen bg-white p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-2 h-8 bg-blue-600"></div>
            <h1 className="text-3xl font-light text-blue-900">Return on Investment Analysis</h1>
          </div>
          <p className="text-lg text-blue-800 font-light ml-5">
            Financial Cascade: Investment to Value Creation
          </p>
          <p className="text-sm text-gray-600 mt-2 ml-5 max-w-4xl">
            This visualization demonstrates the financial transformation from initial investment to net value 
            creation. The $300,000 investment generates $600,000-$790,000 in capabilities, delivering a 
            100-163% return with payback achieved in 9-12 months. This analysis uses conservative external 
            market valuations to quantify delivered value.
          </p>
        </div>

        {/* ROI Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-blue-900 rounded-lg p-6 text-white">
            <div className="text-sm font-light opacity-90 mb-2">Investment</div>
            <div className="text-4xl font-light mb-1">${(investment / 1000).toFixed(0)}K</div>
            <div className="text-xs opacity-75">24 months</div>
          </div>
          
          <div className="bg-blue-600 rounded-lg p-6 text-white">
            <div className="text-sm font-light opacity-90 mb-2">Value Created</div>
            <div className="text-4xl font-light mb-1">
              ${(valueCreated.min / 1000).toFixed(0)}-{(valueCreated.max / 1000).toFixed(0)}K
            </div>
            <div className="text-xs opacity-75">external equivalent</div>
          </div>
          
          <div className="bg-sky-50 border-2 border-blue-600 rounded-lg p-6">
            <div className="text-sm font-light text-blue-900 mb-2">Net Value</div>
            <div className="text-4xl font-light text-blue-900 mb-1">
              ${(netValue.min / 1000).toFixed(0)}-{(netValue.max / 1000).toFixed(0)}K
            </div>
            <div className="text-xs text-blue-700">direct gain</div>
          </div>
          
          <div className="bg-blue-600 rounded-lg p-6 text-white">
            <div className="text-sm font-light opacity-90 mb-2">ROI</div>
            <div className="text-4xl font-light mb-1">{roi.min}-{roi.max}%</div>
            <div className="text-xs opacity-75">return rate</div>
          </div>
        </div>

        {/* Cascade Visualization */}
        <div className="bg-white border-2 border-blue-100 rounded-lg p-8 mb-8">
          <h3 className="text-xl font-light text-blue-900 mb-8">Financial Cascade Flow</h3>
          
          <div className="space-y-6">
            {cascadeSteps.map((step, index) => (
              <div key={index} className="relative">
                {/* Step Card */}
                <div className={`${step.color} ${step.border || ''} rounded-lg p-6 ${step.textColor}`}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-lg font-light">{step.label}</div>
                    <div className="text-3xl font-light">
                      {typeof step.value === 'object' && step.type !== 'roi' ? (
                        `$${(step.value.min / 1000).toFixed(0)}-${(step.value.max / 1000).toFixed(0)}K`
                      ) : step.type === 'roi' ? (
                        `${step.value.min}-${step.value.max}%`
                      ) : (
                        `$${(step.value / 1000).toFixed(0)}K`
                      )}
                    </div>
                  </div>
                  <div className={`text-sm ${step.textColor === 'text-white' ? 'opacity-90' : 'opacity-70'}`}>
                    {step.description}
                  </div>
                </div>

                {/* Arrow */}
                {index < cascadeSteps.length - 1 && (
                  <div className="flex justify-center my-4">
                    <div className="text-4xl text-blue-400">↓</div>
                  </div>
                )}

                {/* Operator Badge */}
                {index === 1 && (
                  <div className="absolute -left-12 top-1/2 transform -translate-y-1/2 bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center text-lg font-light">
                    +
                  </div>
                )}
                {index === 2 && (
                  <div className="absolute -left-12 top-1/2 transform -translate-y-1/2 bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center text-lg font-light">
                    −
                  </div>
                )}
                {index === 3 && (
                  <div className="absolute -left-12 top-1/2 transform -translate-y-1/2 bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center text-lg font-light">
                    ÷
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Formula */}
          <div className="mt-8 pt-8 border-t border-blue-100">
            <div className="bg-sky-50 rounded-lg p-6">
              <div className="text-sm font-medium text-blue-900 mb-3">ROI Calculation Formula</div>
              <div className="font-mono text-blue-800 text-center text-lg">
                ROI = (Value Created − Investment) ÷ Investment × 100
              </div>
              <div className="font-mono text-blue-600 text-center text-sm mt-2">
                ROI = ($600-790K − $300K) ÷ $300K × 100 = {roi.min}-{roi.max}%
              </div>
            </div>
          </div>
        </div>

        {/* Value Composition */}
        <div className="bg-white border-2 border-blue-100 rounded-lg p-8 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-light text-blue-900">Value Composition Breakdown</h3>
            <button 
              onClick={() => setShowDetails(!showDetails)}
              className="text-sm text-blue-600 hover:text-blue-800 font-medium"
            >
              {showDetails ? '− Hide Details' : '+ Show Details'}
            </button>
          </div>
          
          <div className="space-y-4">
            {valueBreakdown.map((item, index) => (
              <div key={index} className="border-b border-blue-50 pb-4 last:border-0">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-blue-900 font-light">{item.name}</span>
                  <span className="text-blue-600 font-medium">
                    {typeof item.value === 'object' 
                      ? `$${(item.value.min / 1000).toFixed(0)}-${(item.value.max / 1000).toFixed(0)}K`
                      : item.value
                    }
                  </span>
                </div>
                {showDetails && typeof item.value === 'object' && (
                  <div className="relative h-3 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className="absolute left-0 top-0 h-full bg-blue-500"
                      style={{ width: `${(item.value.max / valueCreated.max) * 100}%` }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>

          {showDetails && (
            <div className="mt-6 pt-6 border-t border-blue-100">
              <div className="bg-gradient-to-r from-sky-50 to-blue-50 rounded-lg p-4 border-2 border-dashed border-blue-300">
                <div className="text-sm font-medium text-blue-900 mb-2">Capacity Building</div>
                <div className="text-sm text-blue-800">
                  Represents institutional knowledge, trained staff, and self-sufficiency that cannot be 
                  purchased externally. This strategic asset creates compounding value over time through 
                  organizational learning and reduced dependencies.
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Payback Timeline */}
        <div className="bg-white border-2 border-blue-100 rounded-lg p-8 mb-8">
          <h3 className="text-xl font-light text-blue-900 mb-6">Payback Timeline</h3>
          
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-gray-600">Months from Start</span>
              <span className="text-sm text-gray-600">Accumulated Value</span>
            </div>
            
            <div className="space-y-3">
              {monthlyBreakdown.map((point, index) => (
                <div key={index} className="relative">
                  <div className="flex items-center gap-4">
                    <div className="w-16 text-sm font-medium text-blue-900">
                      {point.label}
                    </div>
                    <div className="flex-1 relative h-12 bg-gray-50 rounded overflow-hidden">
                      <div 
                        className={`absolute left-0 top-0 h-full transition-all duration-500 ${
                          point.accumulated >= investment ? 'bg-blue-600' : 'bg-blue-300'
                        }`}
                        style={{ width: `${Math.min((point.accumulated / valueCreated.max) * 100, 100)}%` }}
                      />
                      <div className="absolute inset-0 flex items-center px-4 justify-between">
                        <span className="text-sm font-medium text-blue-900">
                          ${(point.accumulated / 1000).toFixed(0)}K
                        </span>
                        {point.accumulated === investment && (
                          <span className="bg-white px-3 py-1 rounded-full text-xs font-bold text-blue-600 border-2 border-blue-600">
                            PAYBACK ACHIEVED
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-sky-50 rounded-lg p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <div className="text-sm text-blue-700 mb-2">Payback Period</div>
                <div className="text-3xl font-light text-blue-900 mb-1">
                  {paybackMonths.min}-{paybackMonths.max} months
                </div>
                <div className="text-sm text-blue-600">
                  Investment fully recovered by end of Q3
                </div>
              </div>
              <div>
                <div className="text-sm text-blue-700 mb-2">Post-Payback Value</div>
                <div className="text-3xl font-light text-blue-900 mb-1">
                  ${((valueCreated.max - investment) / 1000).toFixed(0)}K
                </div>
                <div className="text-sm text-blue-600">
                  Additional value created after payback
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Comparative Benchmarks */}
        <div className="bg-blue-900 rounded-lg p-8 text-white mb-8">
          <h3 className="text-2xl font-light mb-6">ROI Context & Benchmarks</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-blue-800 rounded-lg p-6">
              <div className="text-sm font-light opacity-90 mb-2">Technology Projects</div>
              <div className="text-3xl font-light mb-1">30-50%</div>
              <div className="text-xs opacity-75">typical ROI range</div>
            </div>
            
            <div className="bg-blue-700 rounded-lg p-6">
              <div className="text-sm font-light opacity-90 mb-2">Analytics Initiatives</div>
              <div className="text-3xl font-light mb-1">50-80%</div>
              <div className="text-xs opacity-75">industry benchmark</div>
            </div>
            
            <div className="bg-blue-600 rounded-lg p-6 border-2 border-white">
              <div className="text-sm font-light mb-2">This Initiative</div>
              <div className="text-3xl font-light mb-1">{roi.min}-{roi.max}%</div>
              <div className="text-xs font-medium">2-3× industry standard</div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-blue-700 text-sm opacity-90">
            This initiative delivers ROI 2-3× higher than typical technology projects and significantly 
            exceeds industry benchmarks for analytics initiatives. The combination of proven delivery 
            efficiency and strategic scope expansion creates exceptional value per dollar invested.
          </div>
        </div>

        {/* Key Insight */}
        <div className="bg-sky-50 border-l-4 border-blue-600 rounded-r-lg p-6">
          <div className="flex items-start gap-4">
            <div className="text-3xl">📈</div>
            <div>
              <div className="font-medium text-lg text-blue-900 mb-2">Financial Discipline Meets Strategic Ambition</div>
              <div className="text-blue-800 font-light">
                The 100-163% ROI is calculated using conservative external market rates and excludes 
                several strategic advantages that cannot be quantified: organizational agility, elimination 
                of procurement delays, knowledge retention, and the compounding value of institutional 
                capacity. The 9-12 month payback period is exceptionally fast for strategic capability 
                building, with value continuing to accrue beyond the initial investment recovery. This 
                represents prudent fiscal management delivering exceptional returns.
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-xs text-gray-500 text-center font-light">
          ROI Analysis | Conservative External Valuations | 24-Month Horizon
        </div>
      </div>
    </div>
  );
}
