import React, { useState } from 'react';
import {
  Folder,
  Box,
  Video,
  Target,
  Clock,
  HardDrive,
  ChevronDown,
  ArrowUpRight,
  ArrowDownRight,
  Layers,
  Camera,
  Download,
  Tag,
  Eye,
  BarChart2,
} from 'lucide-react';
import styles from './Analytics.module.css';
import {
  kpiMetrics,
  performanceDataMap,
  projectStatusList,
  qualityMetrics,
  aiFeatureItems,
  droneTelemetryData,
  geographicLocations,
  aiModelBenchmarks,
  projectInstances,
  recentActivityFeed,
} from '../../data/analyticsData';

export const Analytics = ({ onOpenExport, onInspect3D }) => {
  const [selectedTimeRange, setSelectedTimeRange] = useState('30 Days');
  const [showTimeDropdown, setShowTimeDropdown] = useState(false);
  const [selectedMapLocation, setSelectedMapLocation] = useState(
    geographicLocations[0]
  );
  const [mapZoom, setMapZoom] = useState(1);
  const [hoveredDataPoint, setHoveredDataPoint] = useState(null);

  const performancePoints = performanceDataMap[selectedTimeRange] || performanceDataMap['30 Days'];

  // Icon mapping for KPIs
  const getKpiIcon = (iconName) => {
    switch (iconName) {
      case 'Folder':
        return <Folder className="w-3.5 h-3.5" />;
      case 'Box':
        return <Box className="w-3.5 h-3.5" />;
      case 'Video':
        return <Video className="w-3.5 h-3.5" />;
      case 'Target':
        return <Target className="w-3.5 h-3.5" />;
      case 'Clock':
        return <Clock className="w-3.5 h-3.5" />;
      case 'HardDrive':
        return <HardDrive className="w-3.5 h-3.5" />;
      default:
        return <Target className="w-3.5 h-3.5" />;
    }
  };

  const getBenchmarkIcon = (name) => {
    switch (name) {
      case 'Scan':
        return <Eye className="w-3.5 h-3.5 text-cyan-400" />;
      case 'Layers':
        return <Layers className="w-3.5 h-3.5 text-cyan-400" />;
      case 'BarChart':
        return <BarChart2 className="w-3.5 h-3.5 text-cyan-400" />;
      case 'Camera':
        return <Camera className="w-3.5 h-3.5 text-cyan-400" />;
      case 'Box':
        return <Box className="w-3.5 h-3.5 text-cyan-400" />;
      case 'Tag':
        return <Tag className="w-3.5 h-3.5 text-cyan-400" />;
      default:
        return <Target className="w-3.5 h-3.5 text-cyan-400" />;
    }
  };

  return (
    <div className="p-6 space-y-5 select-none font-sans">
      {/* ========================================================================= */}
      {/* 1. Page Heading & Filter Controls                                         */}
      {/* ========================================================================= */}
      <section
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        data-purpose="heading-and-filters"
      >
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2.5">
            Analytics
            <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/50 px-2 py-0.5 rounded tracking-normal">
              LIVE TELEMETRY
            </span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Insights from drone data to 3D reality.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Time Range Selector */}
          <div className="relative">
            <button
              onClick={() => setShowTimeDropdown(!showTimeDropdown)}
              className="flex items-center gap-2 px-3.5 py-2 bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 rounded-xl text-xs font-medium text-slate-200 transition shadow-sm"
            >
              <span>{selectedTimeRange}</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {showTimeDropdown && (
              <div className="absolute right-0 mt-2 w-36 bg-[#020617]/95 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl p-1 z-40 text-xs">
                {['7 Days', '30 Days', '3 Months', 'Custom'].map((range) => (
                  <button
                    key={range}
                    onClick={() => {
                      setSelectedTimeRange(range);
                      setShowTimeDropdown(false);
                    }}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition ${
                      selectedTimeRange === range
                        ? 'bg-cyan-500/10 text-cyan-400 font-semibold border-l-2 border-cyan-400'
                        : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {range}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Export Button */}
          <button
            onClick={onOpenExport}
            className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-sky-500 to-cyan-500 hover:from-sky-400 hover:to-cyan-400 text-white font-medium text-xs rounded-xl shadow-[0_0_15px_rgba(6,182,212,0.4)] transition cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Report</span>
            <span className="text-[10px] font-bold">›</span>
          </button>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. KPI Metrics Grid (6 cards)                                             */}
      {/* ========================================================================= */}
      <section
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5"
        data-purpose="kpi-metrics-grid"
      >
        {kpiMetrics.map((kpi) => (
          <div
            key={kpi.id}
            className="bg-white/[0.03] border border-white/10 hover:border-cyan-500/40 rounded-2xl p-4 relative overflow-hidden backdrop-blur-xl transition-all shadow-sm group"
          >
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[11px] font-medium leading-tight">{kpi.label}</span>
              <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform shadow-sm">
                {getKpiIcon(kpi.icon)}
              </div>
            </div>

            <div className="mt-2.5 flex items-baseline justify-between">
              <span className="text-2xl font-bold text-white tracking-tight font-display">
                {kpi.value}{' '}
                {kpi.unit && (
                  <span className="text-xs font-normal text-slate-300">{kpi.unit}</span>
                )}
              </span>
              <span
                className={`text-[10px] font-semibold flex items-center gap-0.5 ${
                  kpi.isPositive ? 'text-emerald-400' : 'text-rose-400'
                }`}
              >
                {kpi.change.startsWith('+') ? (
                  <ArrowUpRight className="w-3 h-3" />
                ) : (
                  <ArrowDownRight className="w-3 h-3" />
                )}
                {kpi.change}
              </span>
            </div>
            <p className="text-[9px] text-slate-500 mt-1 font-mono">{kpi.subtext}</p>
          </div>
        ))}
      </section>

      {/* ========================================================================= */}
      {/* 3. Row Two: Performance, Status Donut, Efficiency Comparison              */}
      {/* ========================================================================= */}
      <section
        className="grid grid-cols-1 lg:grid-cols-12 gap-4"
        data-purpose="performance-status-comparison"
      >
        {/* Reconstruction Performance Dual-Axis Chart (5 cols) */}
        <div className="lg:col-span-5 bg-white/[0.03] border border-white/10 rounded-2xl p-6 flex flex-col justify-between shadow-sm relative overflow-hidden group backdrop-blur-xl">
          <div className="absolute inset-0 opacity-20 pointer-events-none dot-matrix-bg" />
          <div className="flex items-center justify-between relative z-10">
            <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
              Reconstruction Performance
            </h2>
            <div className="flex items-center bg-white/5 p-1 rounded-xl border border-white/10 text-[10px]">
              {['7 Days', '30 Days', '3 Months', 'Custom'].map((range) => (
                <button
                  key={range}
                  onClick={() => setSelectedTimeRange(range)}
                  className={`px-2.5 py-1 rounded-lg transition ${
                    selectedTimeRange === range
                      ? 'bg-cyan-500 text-white font-medium shadow-[0_0_10px_rgba(6,182,212,0.5)]'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>

          {/* Dual Axis SVG Chart with glowing curve & bar columns */}
          <div className="my-3 relative h-48 w-full">
            <svg
              className="w-full h-full overflow-visible"
              viewBox="0 0 460 170"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="cyanLineGrad" x1="0%" x2="100%" y1="0%" y2="0%">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="100%" stopColor="#00f2fe" />
                </linearGradient>
                <linearGradient id="cyanBarGrad" x1="0%" x2="0%" y1="0%" y2="100%">
                  <stop offset="0%" stopColor="#06b6d4" />
                  <stop offset="100%" stopColor="#0284c7" />
                </linearGradient>
              </defs>

              {/* Horizontal Grid Lines */}
              <line stroke="#16253b" strokeWidth="0.7" x1="30" x2="425" y1="15" y2="15" />
              <line stroke="#16253b" strokeWidth="0.7" x1="30" x2="425" y1="45" y2="45" />
              <line stroke="#16253b" strokeWidth="0.7" x1="30" x2="425" y1="75" y2="75" />
              <line stroke="#16253b" strokeWidth="0.7" x1="30" x2="425" y1="105" y2="105" />
              <line stroke="#16253b" strokeWidth="0.7" x1="30" x2="425" y1="135" y2="135" />

              {/* Left Y-Axis (Accuracy %) */}
              <text fill="#64748b" fontFamily="sans-serif" fontSize="8" x="5" y="18">
                100
              </text>
              <text fill="#64748b" fontFamily="sans-serif" fontSize="8" x="10" y="48">
                95
              </text>
              <text fill="#64748b" fontFamily="sans-serif" fontSize="8" x="10" y="78">
                90
              </text>
              <text fill="#64748b" fontFamily="sans-serif" fontSize="8" x="10" y="108">
                85
              </text>
              <text fill="#64748b" fontFamily="sans-serif" fontSize="8" x="10" y="138">
                80
              </text>
              <text
                fill="#64748b"
                fontSize="7"
                fontWeight="bold"
                transform="rotate(-90)"
                x="-70"
                y="8"
              >
                Accuracy (%)
              </text>

              {/* Right Y-Axis (Processing Time min) */}
              <text fill="#64748b" fontFamily="sans-serif" fontSize="8" x="432" y="18">
                40
              </text>
              <text fill="#64748b" fontFamily="sans-serif" fontSize="8" x="432" y="48">
                30
              </text>
              <text fill="#64748b" fontFamily="sans-serif" fontSize="8" x="432" y="78">
                20
              </text>
              <text fill="#64748b" fontFamily="sans-serif" fontSize="8" x="432" y="108">
                10
              </text>
              <text fill="#64748b" fontFamily="sans-serif" fontSize="8" x="432" y="138">
                0
              </text>
              <text
                fill="#64748b"
                fontSize="7"
                fontWeight="bold"
                transform="rotate(-90)"
                x="-95"
                y="452"
              >
                Processing Time (min)
              </text>

              {/* Bars and Accuracy Path */}
              {(() => {
                const n = performancePoints.length;
                const startX = 60;
                const endX = 390;
                const step = (endX - startX) / Math.max(1, n - 1);

                const accuracyCoords = [];

                return (
                  <>
                    {performancePoints.map((pt, idx) => {
                      const cx = startX + idx * step;
                      // Mapping 80..100% to y=135..15
                      const accNormalized = (pt.accuracy - 80) / 20;
                      const cy = 135 - accNormalized * 120;
                      accuracyCoords.push({ x: cx, y: cy });

                      // Time mapped 0..40 min to y=135..15
                      const successHeight = (pt.successfulTime / 40) * 120;
                      const failHeight = (pt.failedTime / 40) * 120;

                      return (
                        <g
                          key={pt.date}
                          onMouseEnter={() => setHoveredDataPoint(idx)}
                          onMouseLeave={() => setHoveredDataPoint(null)}
                          className="cursor-pointer"
                        >
                          {/* Success bar */}
                          <rect
                            fill="url(#cyanBarGrad)"
                            height={successHeight}
                            opacity="0.85"
                            rx="1.5"
                            width="7"
                            x={cx - 3.5}
                            y={135 - successHeight}
                          />

                          {/* Fail bar if any */}
                          {pt.failedTime > 0 && (
                            <rect
                              fill="#f43f5e"
                              height={failHeight}
                              opacity="0.95"
                              rx="1.5"
                              width="7"
                              x={cx + 5}
                              y={135 - failHeight}
                            />
                          )}

                          {/* X-axis date label */}
                          <text
                            fill="#64748b"
                            fontSize="8"
                            textAnchor="middle"
                            x={cx}
                            y="152"
                          >
                            {pt.date}
                          </text>
                        </g>
                      );
                    })}

                    {/* Smooth glowing line path */}
                    {accuracyCoords.length > 1 && (
                      <path
                        d={accuracyCoords.reduce((acc, curr, i) => {
                          if (i === 0) return `M ${curr.x} ${curr.y}`;
                          const prev = accuracyCoords[i - 1];
                          const cp1x = prev.x + (curr.x - prev.x) / 2;
                          const cp1y = prev.y;
                          const cp2x = prev.x + (curr.x - prev.x) / 2;
                          const cp2y = curr.y;
                          return `${acc} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${curr.x} ${curr.y}`;
                        }, '')}
                        fill="none"
                        stroke="url(#cyanLineGrad)"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        className="filter drop-shadow-[0_0_6px_rgba(6,182,212,0.9)]"
                      />
                    )}

                    {/* Node points */}
                    {accuracyCoords.map((pt, i) => (
                      <g key={i}>
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          fill="#ffffff"
                          r={hoveredDataPoint === i ? 4.5 : 3}
                          stroke="#00f2fe"
                          strokeWidth="2"
                        />
                        {hoveredDataPoint === i && (
                          <g>
                            <rect
                              x={pt.x - 30}
                              y={pt.y - 25}
                              width="60"
                              height="18"
                              rx="4"
                              fill="#070e1c"
                              stroke="#00f2fe"
                              strokeWidth="1"
                            />
                            <text
                              x={pt.x}
                              y={pt.y - 13}
                              fill="#ffffff"
                              fontSize="8"
                              fontWeight="bold"
                              textAnchor="middle"
                            >
                              {performancePoints[i].accuracy}%
                            </text>
                          </g>
                        )}
                      </g>
                    ))}
                  </>
                );
              })()}
            </svg>
          </div>

          {/* Bottom Legend */}
          <div className="flex items-center justify-center gap-4 text-[10px] text-slate-300 pt-2 border-t border-[#13233b]">
            <span className="flex items-center gap-1.5">
              <span className="w-3.5 h-0.5 bg-cyan-400 inline-block shadow-[0_0_5px_#00f2fe]" />
              Accuracy (%)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-sm bg-cyan-500 inline-block" />
              Processing Time (min)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-sm bg-[#06b6d4] inline-block" />
              Successful
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-sm bg-rose-500 inline-block" />
              Failed
            </span>
          </div>
        </div>

        {/* Project Status Donut Card (3 cols) */}
        <div className="lg:col-span-3 bg-white/[0.03] border border-white/10 rounded-2xl p-6 flex flex-col justify-between shadow-sm backdrop-blur-xl relative overflow-hidden group">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
              Project Status
            </h2>
            <span className="text-[9px] font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-800/40 px-2 py-0.5 rounded-full">
              Synchronized
            </span>
          </div>

          {/* Donut Graphic & Legend */}
          <div className="flex items-center justify-between my-auto py-2">
            <div className="relative w-36 h-36 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 100 100">
                {/* Completed (64%) */}
                <circle
                  cx="50"
                  cy="50"
                  fill="transparent"
                  r="38"
                  stroke="#10b981"
                  strokeDasharray="238.7"
                  strokeDashoffset="86"
                  strokeWidth="13"
                />
                {/* Processing (18%) */}
                <circle
                  cx="50"
                  cy="50"
                  fill="transparent"
                  r="38"
                  stroke="#0284c7"
                  strokeDasharray="238.7"
                  strokeDashoffset="195.7"
                  strokeWidth="13"
                  style={{
                    transformOrigin: 'center',
                    transform: 'rotate(230deg)',
                  }}
                />
                {/* Failed (8%) */}
                <circle
                  cx="50"
                  cy="50"
                  fill="transparent"
                  r="38"
                  stroke="#ef4444"
                  strokeDasharray="238.7"
                  strokeDashoffset="219"
                  strokeWidth="13"
                  style={{
                    transformOrigin: 'center',
                    transform: 'rotate(295deg)',
                  }}
                />
                {/* Queued (10%) */}
                <circle
                  cx="50"
                  cy="50"
                  fill="transparent"
                  r="38"
                  stroke="#f59e0b"
                  strokeDasharray="238.7"
                  strokeDashoffset="214"
                  strokeWidth="13"
                  style={{
                    transformOrigin: 'center',
                    transform: 'rotate(324deg)',
                  }}
                />
              </svg>

              {/* Center Metric */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-2xl font-black text-white leading-none font-display">
                  15
                </span>
                <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wider mt-1">
                  Total Projects
                </span>
              </div>
            </div>

            {/* Segment Legend */}
            <div className="space-y-2 text-xs">
              {projectStatusList.map((stat) => (
                <div key={stat.name} className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-1.5 text-slate-300 text-[11px]">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: stat.hex }}
                    />
                    {stat.name}
                  </span>
                  <span className="font-bold text-white text-[11px] font-mono">
                    {stat.percentage}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          <p className="text-[10px] text-center text-slate-500 border-t border-white/5 pt-2 font-mono">
            Realtime project queue synchronization
          </p>
        </div>

        {/* Single-Pass Reconstruction Efficiency (4 cols) */}
        <div className="lg:col-span-4 bg-white/[0.03] border border-white/10 rounded-2xl p-6 flex flex-col justify-between shadow-sm backdrop-blur-xl relative overflow-hidden group">
          <div>
            <div className="flex justify-between items-start">
              <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
                Reconstruction Efficiency
              </h2>
              <span className="text-cyan-400 font-mono text-sm font-bold">94.2%</span>
            </div>
            <p className="text-[10px] text-slate-500 mt-0.5">
              Compared to traditional multi-pass survey
            </p>
          </div>

          <div className="grid grid-cols-12 gap-3 my-2 items-center">
            {/* Multi-Pass Column */}
            <div className="col-span-4 bg-white/[0.02] border border-white/10 rounded-xl p-2.5 text-center">
              <span className="text-[9px] uppercase font-bold text-slate-500 block mb-1">
                Traditional
              </span>
              <span className="text-xs font-semibold text-slate-300 block">
                3 <span className="text-[9px] font-normal text-slate-500">Flights</span>
              </span>
              <span className="text-[10px] text-slate-400 block mt-0.5">42 min</span>
              <div className="my-1.5 border-t border-white/5" />
              <span className="text-xs font-semibold text-slate-300 block">18.4 GB</span>
              <span className="text-[9px] text-slate-500 block">Data Volume</span>
              <div className="my-1.5 border-t border-white/5" />
              <span className="text-xs font-semibold text-slate-300 block">31 min</span>
              <span className="text-[9px] text-slate-500 block">Processing</span>
            </div>

            {/* Single-Pass VoxelFLY Column */}
            <div className="col-span-4 bg-cyan-500/10 border border-cyan-400/40 rounded-xl p-2.5 text-center shadow-[0_0_15px_rgba(6,182,212,0.15)]">
              <span className="text-[9px] uppercase font-bold text-cyan-300 block mb-1">
                VoxelFLY
              </span>
              <span className="text-xs font-bold text-white block">
                1 <span className="text-[9px] font-normal text-cyan-200">Flight</span>
              </span>
              <span className="text-[10px] text-cyan-300 block mt-0.5">16 min</span>
              <div className="my-1.5 border-t border-cyan-500/30" />
              <span className="text-xs font-bold text-white block">7.2 GB</span>
              <span className="text-[9px] text-cyan-300 block">Data Volume</span>
              <div className="my-1.5 border-t border-cyan-500/30" />
              <span className="text-xs font-bold text-white block">18 min</span>
              <span className="text-[9px] text-cyan-300 block">Processing</span>
            </div>

            {/* Big Circular Indicator */}
            <div className="col-span-4 flex flex-col items-center justify-center text-center">
              <div className="relative w-20 h-20 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                  <path
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="#1e293b"
                    strokeWidth="3"
                  />
                  <path
                    className="drop-shadow-[0_0_6px_#00f2fe]"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="#22d3ee"
                    strokeDasharray="62, 100"
                    strokeLinecap="round"
                    strokeWidth="3.2"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xl font-black text-white text-glow font-display">
                    62%
                  </span>
                </div>
              </div>
              <span className="text-[9px] font-bold text-cyan-400 uppercase tracking-tight mt-1">
                Mission Time Reduced
              </span>
            </div>
          </div>

          {/* Thermal Signature Meter (Artistic Flair Design) */}
          <div className="pt-2 border-t border-white/5 space-y-1.5">
            <div className="flex justify-between items-center text-[10px] font-mono">
              <span className="text-slate-500 uppercase">Thermal Signature</span>
              <span className="text-white">42.1°C</span>
            </div>
            <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
              <div className="w-2/3 h-full bg-gradient-to-r from-cyan-600 to-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.5)]" />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. Reconstruction Quality Row (6 Gauges)                                  */}
      {/* ========================================================================= */}
      <section
        className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 shadow-sm backdrop-blur-xl relative overflow-hidden group"
        data-purpose="reconstruction-quality-gauges"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
              3D Reconstruction Quality
            </h2>
            <p className="text-[10px] text-slate-400">
              Deep photogrammetry verification metrics against RTK GNSS ground truth
            </p>
          </div>
          <span className="text-[9px] font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/50 px-2.5 py-1 rounded-full">
            Tolerance: &lt; 1.2 cm
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {qualityMetrics.map((meter) => {
            const strokeColor = meter.strokeColor || '#00f2fe';
            return (
              <div
                key={meter.id}
                className="flex flex-col items-center text-center group cursor-pointer hover:scale-105 transition-transform"
                onClick={() => onInspect3D(geographicLocations[0])}
              >
                <div className="relative w-20 h-20 flex items-center justify-center">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                    <circle
                      cx="18"
                      cy="18"
                      fill="none"
                      r="15"
                      stroke="#12253f"
                      strokeWidth="2.8"
                    />
                    <circle
                      className="drop-shadow-[0_0_5px_rgba(0,242,254,0.7)]"
                      cx="18"
                      cy="18"
                      fill="none"
                      r="15"
                      stroke={strokeColor}
                      strokeDasharray={`${meter.percentage}, 100`}
                      strokeLinecap="round"
                      strokeWidth="2.8"
                    />
                  </svg>
                  <span className="absolute text-sm font-bold text-white font-mono">
                    {meter.displayValue}
                  </span>
                </div>
                <span className="text-xs font-semibold text-slate-200 mt-2">
                  {meter.title}
                </span>
                <span className="text-[9px] text-slate-400">{meter.subtitle}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. AI Feature & Drone Mission Telemetry Row                               */}
      {/* ========================================================================= */}
      <section
        className="grid grid-cols-1 lg:grid-cols-12 gap-4"
        data-purpose="ai-and-drone-telemetry"
      >
        {/* AI Feature Detection (6 cols) */}
        <div className="lg:col-span-6 bg-white/[0.03] border border-white/10 rounded-2xl p-6 flex flex-col justify-between shadow-sm backdrop-blur-xl relative overflow-hidden group">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
                AI Feature Detection
              </h2>
              <p className="text-[10px] text-slate-500">
                Semantic neural segmentation breakdown
              </p>
            </div>
            <span className="text-[9px] font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/50 px-2.5 py-0.5 rounded-full">
              Active Neural Models
            </span>
          </div>

          {/* Horizontal Progress Bars */}
          <div className="space-y-3 my-2">
            {aiFeatureItems.map((item) => (
              <div key={item.name}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300 font-medium">{item.name}</span>
                  <span className="font-bold text-white font-mono">{item.value}</span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${item.barColor} rounded-full transition-all duration-700 ${
                      item.glow ? 'shadow-[0_0_10px_#22d3ee]' : ''
                    }`}
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="text-[9px] text-slate-500 font-mono flex items-center justify-between border-t border-white/5 pt-2">
            <span>Confidence Index: 98.4%</span>
            <span>Refreshed 4m ago</span>
          </div>
        </div>

        {/* Drone Mission Analytics (6 cols) */}
        <div className="lg:col-span-6 bg-white/[0.03] border border-white/10 rounded-2xl p-6 flex flex-col justify-between shadow-sm backdrop-blur-xl relative overflow-hidden group">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
                Drone Mission Analytics
              </h2>
              <p className="text-[10px] text-slate-500">
                Tactical telemetry and survey deployment logs
              </p>
            </div>
            <span className="text-[9px] font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-800/50 px-2.5 py-0.5 rounded-full flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-effect" />
              Live Telemetry
            </span>
          </div>

          <div className="grid grid-cols-12 gap-3 my-2 items-center">
            {/* Tactical Drone Wireframe Graphic (4 cols) */}
            <div className="col-span-4 bg-white/[0.02] border border-white/10 rounded-xl p-3 flex flex-col items-center justify-center relative overflow-hidden group dot-matrix-bg">
              <div className="absolute inset-0 bg-cyan-950/10 pointer-events-none" />

              <svg className="w-24 h-20 stroke-cyan-400 fill-none" viewBox="0 0 100 80">
                {/* Rotors with rotational visual effect */}
                <circle
                  className="opacity-80 rotor-spin-anim"
                  cx="20"
                  cy="20"
                  r="14"
                  strokeDasharray="3 2"
                  strokeWidth="1.2"
                />
                <circle
                  className="opacity-80 rotor-spin-anim"
                  cx="80"
                  cy="20"
                  r="14"
                  strokeDasharray="3 2"
                  strokeWidth="1.2"
                />
                <circle
                  className="opacity-80 rotor-spin-anim"
                  cx="20"
                  cy="60"
                  r="14"
                  strokeDasharray="3 2"
                  strokeWidth="1.2"
                />
                <circle
                  className="opacity-80 rotor-spin-anim"
                  cx="80"
                  cy="60"
                  r="14"
                  strokeDasharray="3 2"
                  strokeWidth="1.2"
                />

                {/* Arms */}
                <line strokeWidth="2" x1="20" x2="50" y1="20" y2="40" />
                <line strokeWidth="2" x1="80" x2="50" y1="20" y2="40" />
                <line strokeWidth="2" x1="20" x2="50" y1="60" y2="40" />
                <line strokeWidth="2" x1="80" x2="50" y1="60" y2="40" />

                {/* Central Body */}
                <rect
                  fill="#0c233c"
                  height="16"
                  rx="4"
                  stroke="#00f2fe"
                  strokeWidth="1.5"
                  width="16"
                  x="42"
                  y="32"
                />
                <circle className="pulse-effect" cx="50" cy="40" fill="#00f2fe" r="3" />
              </svg>

              <span className="text-[9px] font-mono text-cyan-300 mt-1 uppercase tracking-wider font-bold">
                {droneTelemetryData.callsign}
              </span>
            </div>

            {/* Primary Flight Metrics (4 cols) */}
            <div className="col-span-4 space-y-2 text-left">
              <div>
                <span className="text-[10px] text-slate-500 block leading-tight font-mono uppercase">
                  Flights Completed
                </span>
                <span className="text-lg font-black text-white font-mono">
                  {droneTelemetryData.flightsCompleted}
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 block leading-tight font-mono uppercase">
                  Total Flight Distance
                </span>
                <span className="text-lg font-black text-cyan-400 font-mono">
                  {droneTelemetryData.totalDistanceKm}{' '}
                  <span className="text-xs font-normal text-slate-300">km</span>
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 block leading-tight font-mono uppercase">
                  Total Flight Time
                </span>
                <span className="text-lg font-black text-white font-mono">
                  {droneTelemetryData.totalFlightHours}{' '}
                  <span className="text-xs font-normal text-slate-300">hrs</span>
                </span>
              </div>
            </div>

            {/* Secondary Metrics (4 cols) */}
            <div className="col-span-4 space-y-2">
              <div className="bg-white/[0.02] border border-white/10 rounded-xl p-2">
                <span className="text-[9px] text-slate-500 uppercase font-mono block">Average Altitude</span>
                <span className="text-sm font-bold text-white font-mono">
                  {droneTelemetryData.averageAltitudeM} m
                </span>
              </div>
              <div className="bg-white/[0.02] border border-white/10 rounded-xl p-2">
                <span className="text-[9px] text-slate-500 uppercase font-mono block">Average Speed</span>
                <span className="text-sm font-bold text-cyan-400 font-mono">
                  {droneTelemetryData.averageSpeedMs} m/s
                </span>
              </div>
              <div className="bg-white/[0.02] border border-white/10 rounded-xl p-2">
                <span className="text-[9px] text-slate-500 uppercase font-mono block">Area Covered</span>
                <span className="text-sm font-bold text-white font-mono">
                  {droneTelemetryData.areaCoveredKm2} km²
                </span>
              </div>
            </div>
          </div>

          <div className="text-[9px] text-slate-500 font-mono flex items-center justify-between border-t border-white/5 pt-2">
            <span>Battery health index: {droneTelemetryData.batteryHealth}%</span>
            <span>Link quality: {droneTelemetryData.linkQuality}% (Mesh active)</span>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. Geographic Coverage Map & Compute Resource Usage                       */}
      {/* ========================================================================= */}
      <section
        className="grid grid-cols-1 lg:grid-cols-12 gap-4"
        data-purpose="geography-and-compute-utilization"
      >
        {/* Geographic Reconstruction Coverage Map (7 cols) */}
        <div className="lg:col-span-7 bg-white/[0.03] border border-white/10 rounded-2xl p-6 flex flex-col justify-between shadow-sm backdrop-blur-xl relative overflow-hidden group">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
                Geographic Reconstruction Coverage
              </h2>
              <p className="text-[10px] text-slate-500">
                High-resolution orthomosaic spatial distribution
              </p>
            </div>
            <span className="text-[9px] font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/50 px-2.5 py-0.5 rounded-full">
              WGS84 / UTM Zone 44N
            </span>
          </div>

          <div className="grid grid-cols-12 gap-3 my-1">
            {/* Simulated Aerial Satellite GIS Map View (7 cols) */}
            <div className="col-span-7 relative h-48 bg-[#020617] rounded-xl overflow-hidden border border-white/10 select-none group">
              <div className="absolute inset-0 opacity-20 pointer-events-none dot-matrix-bg" />

              {/* Background Satellite Topographic Map Grid */}
              <svg
                className="w-full h-full opacity-65 transition-transform duration-300"
                style={{ transform: `scale(${mapZoom})` }}
                viewBox="0 0 300 200"
              >
                <defs>
                  <radialGradient cx="50%" cy="50%" id="satGlow" r="50%">
                    <stop offset="0%" stopColor="#0c233c" />
                    <stop offset="100%" stopColor="#040914" />
                  </radialGradient>
                </defs>
                <rect fill="url(#satGlow)" height="200" width="300" />

                {/* Topographic Contour Lines */}
                <path
                  d="M 10,80 Q 90,40 180,90 T 290,60"
                  fill="none"
                  stroke="#163156"
                  strokeWidth="1"
                />
                <path
                  d="M 20,110 Q 110,60 190,120 T 300,90"
                  fill="none"
                  stroke="#1a3964"
                  strokeWidth="1.2"
                />
                <path
                  d="M 0,140 Q 80,110 160,150 T 280,120"
                  fill="none"
                  stroke="#132742"
                  strokeWidth="0.8"
                />
                <path
                  d="M 40,170 Q 120,130 210,180 T 300,160"
                  fill="none"
                  stroke="#102138"
                  strokeWidth="0.8"
                />

                {/* Orthomosaic Flight Polygons */}
                <polygon
                  fill="rgba(6,182,212,0.12)"
                  points="40,30 110,20 130,70 60,80"
                  stroke="#06b6d4"
                  strokeDasharray="3,2"
                  strokeWidth="1"
                />
                <polygon
                  fill="rgba(6,182,212,0.15)"
                  points="170,40 240,30 260,80 190,95"
                  stroke="#00f2fe"
                  strokeWidth="1.2"
                />
                <polygon
                  fill="rgba(56,189,248,0.12)"
                  points="50,110 120,100 135,150 70,165"
                  stroke="#38bdf8"
                  strokeWidth="1"
                />
                <polygon
                  fill="rgba(6,182,212,0.18)"
                  points="180,120 250,110 270,160 200,175"
                  stroke="#06b6d4"
                  strokeWidth="1.2"
                />
              </svg>

              {/* Pin 1: Campus_North */}
              <button
                onClick={() => {
                  setSelectedMapLocation(geographicLocations[0]);
                  onInspect3D(geographicLocations[0]);
                }}
                className="absolute top-8 left-12 flex items-center gap-1 group/pin cursor-pointer z-10"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 border border-white pulse-effect shadow-[0_0_10px_#00f2fe]" />
                <span className="text-[9px] font-mono bg-black/70 backdrop-blur-sm text-cyan-300 px-1.5 py-0.5 rounded border border-white/10 font-bold group-hover/pin:bg-cyan-950">
                  Campus_North
                </span>
              </button>

              {/* Pin 2: Quarry_Site */}
              <button
                onClick={() => {
                  setSelectedMapLocation(geographicLocations[1]);
                  onInspect3D(geographicLocations[1]);
                }}
                className="absolute top-12 right-8 flex items-center gap-1 group/pin cursor-pointer z-10"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 border border-white pulse-effect shadow-[0_0_10px_#00f2fe]" />
                <span className="text-[9px] font-mono bg-black/70 backdrop-blur-sm text-cyan-300 px-1.5 py-0.5 rounded border border-white/10 font-bold group-hover/pin:bg-cyan-950">
                  Quarry_Site
                </span>
              </button>

              {/* Pin 3: Stadium_3D */}
              <button
                onClick={() => {
                  setSelectedMapLocation(geographicLocations[2]);
                  onInspect3D(geographicLocations[2]);
                }}
                className="absolute bottom-14 left-14 flex items-center gap-1 group/pin cursor-pointer z-10"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 border border-white pulse-effect shadow-[0_0_10px_#00f2fe]" />
                <span className="text-[9px] font-mono bg-black/70 backdrop-blur-sm text-cyan-300 px-1.5 py-0.5 rounded border border-white/10 font-bold group-hover/pin:bg-cyan-950">
                  Stadium_3D
                </span>
              </button>

              {/* Pin 4: Construction_Zone */}
              <button
                onClick={() => {
                  setSelectedMapLocation(geographicLocations[3]);
                  onInspect3D(geographicLocations[3]);
                }}
                className="absolute bottom-6 right-10 flex items-center gap-1 group/pin cursor-pointer z-10"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 border border-white pulse-effect shadow-[0_0_10px_#00f2fe]" />
                <span className="text-[9px] font-mono bg-black/70 backdrop-blur-sm text-cyan-300 px-1.5 py-0.5 rounded border border-white/10 font-bold group-hover/pin:bg-cyan-950">
                  Construction_Zone
                </span>
              </button>

              {/* Artistic Flair HUD Coordinates Box */}
              <div className="absolute bottom-2 left-2 z-10 bg-black/50 backdrop-blur-md px-2.5 py-1.5 rounded-lg border border-white/10 text-[9px] font-mono space-y-0.5 pointer-events-none hidden sm:block">
                <div className="flex justify-between gap-3">
                  <span className="text-slate-500">LAT:</span>
                  <span className="text-cyan-400">34.0522° N</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-slate-500">LNG:</span>
                  <span className="text-cyan-400">118.2437° W</span>
                </div>
              </div>

              {/* Map Zoom Buttons */}
              <div className="absolute bottom-2 right-2 flex flex-col gap-1 z-10">
                <button
                  onClick={() => setMapZoom(Math.min(1.5, mapZoom + 0.15))}
                  className="w-6 h-6 bg-white/5 hover:bg-white/10 text-slate-200 rounded-lg border border-white/10 text-xs flex items-center justify-center font-bold transition backdrop-blur-sm"
                >
                  +
                </button>
                <button
                  onClick={() => setMapZoom(Math.max(0.85, mapZoom - 0.15))}
                  className="w-6 h-6 bg-white/5 hover:bg-white/10 text-slate-200 rounded-lg border border-white/10 text-xs flex items-center justify-center font-bold transition backdrop-blur-sm"
                >
                  −
                </button>
              </div>
            </div>

            {/* Locations Metadata List (5 cols) */}
            <div className="col-span-5 space-y-1.5 flex flex-col justify-center">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block font-mono">
                Recent Locations
              </span>

              {geographicLocations.map((loc) => (
                <div
                  key={loc.id}
                  onClick={() => onInspect3D(loc)}
                  className="bg-white/[0.02] hover:bg-white/[0.05] border border-white/10 hover:border-cyan-500/50 p-2 rounded-xl flex items-center justify-between cursor-pointer transition group"
                >
                  <div>
                    <span className="text-[11px] font-semibold text-white group-hover:text-cyan-300 block">
                      {loc.name}
                    </span>
                    <span className="text-[9px] text-slate-500 font-mono">
                      Area: {loc.areaKm2} km²
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-bold text-cyan-400 font-mono block">
                      Acc: {loc.accuracyPercent}%
                    </span>
                    <span className="text-[8px] text-slate-500 group-hover:text-cyan-400 flex items-center gap-0.5 justify-end font-mono">
                      <Box className="w-2.5 h-2.5" /> 3D Inspect
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="text-[9px] text-slate-500 font-mono flex items-center justify-between border-t border-white/5 pt-2">
            <span>Projection: Universal Transverse Mercator</span>
            <span>Total Map Area: 20.5 km²</span>
          </div>
        </div>

        {/* Compute & Resource Usage (5 cols) */}
        <div className="lg:col-span-5 bg-white/[0.03] border border-white/10 rounded-2xl p-6 flex flex-col justify-between shadow-sm backdrop-blur-xl relative overflow-hidden group">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
              Compute &amp; Resource Usage
            </h2>
            <div className="flex items-center gap-2 text-[9px] font-mono">
              <span className="flex items-center gap-1 text-cyan-400">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_6px_#00f2fe]" /> GPU
              </span>
              <span className="flex items-center gap-1 text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_#10b981]" /> CPU
              </span>
              <span className="flex items-center gap-1 text-amber-400">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_6px_#f59e0b]" /> RAM
              </span>
            </div>
          </div>

          {/* Multi-Line Graph SVG */}
          <div className="my-2 h-36 w-full">
            <svg
              className="w-full h-full overflow-visible"
              viewBox="0 0 360 130"
              preserveAspectRatio="none"
            >
              {/* Y-Axis Marks */}
              <line stroke="rgba(255,255,255,0.06)" strokeWidth="0.8" x1="25" x2="350" y1="15" y2="15" />
              <line stroke="rgba(255,255,255,0.06)" strokeWidth="0.8" x1="25" x2="350" y1="45" y2="45" />
              <line stroke="rgba(255,255,255,0.06)" strokeWidth="0.8" x1="25" x2="350" y1="75" y2="75" />
              <line stroke="rgba(255,255,255,0.06)" strokeWidth="0.8" x1="25" x2="350" y1="105" y2="105" />

              <text fill="#64748b" fontSize="7" x="5" y="18">
                100
              </text>
              <text fill="#64748b" fontSize="7" x="8" y="48">
                75
              </text>
              <text fill="#64748b" fontSize="7" x="8" y="78">
                50
              </text>
              <text fill="#64748b" fontSize="7" x="8" y="108">
                25
              </text>
              <text fill="#64748b" fontSize="7" x="12" y="125">
                0
              </text>
              <text
                fill="#64748b"
                fontSize="6"
                fontWeight="bold"
                transform="rotate(-90)"
                x="-70"
                y="4"
              >
                Usage (%)
              </text>

              {/* GPU Curve (Cyan, high usage) */}
              <path
                className="drop-shadow-[0_0_4px_#00f2fe]"
                d="M 30 45 Q 80 25, 140 35 T 230 25 T 310 32 T 345 28"
                fill="none"
                stroke="#00f2fe"
                strokeWidth="2"
              />

              {/* CPU Curve (Emerald, medium usage) */}
              <path
                d="M 30 75 Q 90 60, 150 72 T 240 65 T 320 60 T 345 68"
                fill="none"
                stroke="#10b981"
                strokeWidth="1.8"
              />

              {/* RAM Curve (Amber, lower usage) */}
              <path
                d="M 30 95 Q 85 85, 145 92 T 235 88 T 315 90 T 345 86"
                fill="none"
                stroke="#f59e0b"
                strokeWidth="1.8"
              />

              {/* Timeline markers */}
              <text fill="#64748b" fontSize="7" x="30" y="126">
                10:00
              </text>
              <text fill="#64748b" fontSize="7" x="90" y="126">
                12:00
              </text>
              <text fill="#64748b" fontSize="7" x="155" y="126">
                14:00
              </text>
              <text fill="#64748b" fontSize="7" x="220" y="126">
                16:00
              </text>
              <text fill="#64748b" fontSize="7" x="280" y="126">
                18:00
              </text>
              <text fill="#64748b" fontSize="7" x="330" y="126">
                20:00
              </text>
            </svg>
          </div>

          {/* Mini Metrics Box Row */}
          <div className="grid grid-cols-4 gap-2 text-center pt-2 border-t border-white/5">
            <div className="bg-white/[0.02] border border-cyan-500/20 p-2 rounded-xl">
              <span className="text-[9px] text-cyan-400 block font-semibold font-mono">GPU</span>
              <span className="text-sm font-black text-white font-mono">72%</span>
            </div>
            <div className="bg-white/[0.02] border border-emerald-500/20 p-2 rounded-xl">
              <span className="text-[9px] text-emerald-400 block font-semibold font-mono">CPU</span>
              <span className="text-sm font-black text-white font-mono">48%</span>
            </div>
            <div className="bg-white/[0.02] border border-amber-500/20 p-2 rounded-xl">
              <span className="text-[9px] text-amber-400 block font-semibold font-mono">RAM</span>
              <span className="text-sm font-black text-white font-mono">64%</span>
            </div>
            <div className="bg-white/[0.02] border border-white/10 p-2 rounded-xl">
              <span className="text-[9px] text-slate-500 block font-semibold font-mono">Storage</span>
              <span className="text-sm font-black text-white font-mono">78%</span>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. Detail Tables & Logs Row (AI Models, Projects Table, Recent Activity)  */}
      {/* ========================================================================= */}
      <section
        className="grid grid-cols-1 lg:grid-cols-12 gap-4 pb-4"
        data-purpose="details-tables-and-logs"
      >
        {/* AI Model Performance (3 cols) */}
        <div className="lg:col-span-3 bg-white/[0.03] border border-white/10 rounded-2xl p-6 flex flex-col justify-between shadow-sm backdrop-blur-xl relative overflow-hidden group">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
              AI Model Performance
            </h2>
            <span className="text-[9px] font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/40 px-2 py-0.5 rounded-full">
              v3.4-prod
            </span>
          </div>

          <div className="space-y-3 my-auto">
            {aiModelBenchmarks.map((bench) => (
              <div key={bench.task} className="flex items-center justify-between">
                <span className="text-xs text-slate-300 flex items-center gap-2">
                  {getBenchmarkIcon(bench.iconName)}
                  {bench.task}
                </span>
                <span className="text-xs font-bold text-white font-mono">
                  {bench.accuracy}%
                </span>
              </div>
            ))}
          </div>

          <div className="text-[9px] text-slate-500 font-mono text-center border-t border-white/5 pt-2">
            Model inference running on TensorRT 8.6
          </div>
        </div>

        {/* Project Performance Table (6 cols) */}
        <div className="lg:col-span-6 bg-white/[0.03] border border-white/10 rounded-2xl p-6 flex flex-col justify-between shadow-sm backdrop-blur-xl relative overflow-hidden group">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
                Project Performance
              </h2>
              <p className="text-[10px] text-slate-500">
                Granular job execution logs &amp; spatial bounds
              </p>
            </div>
            <span className="text-[9px] font-mono text-slate-400 bg-white/5 border border-white/10 px-2.5 py-0.5 rounded-full">
              Latest Batch
            </span>
          </div>

          <div className="overflow-x-auto my-auto">
            <table className="w-full text-left text-[11px]">
              <thead>
                <tr className="text-slate-500 border-b border-white/10 uppercase text-[9px] tracking-wider font-mono">
                  <th className="pb-2.5">#</th>
                  <th className="pb-2.5">Project Name</th>
                  <th className="pb-2.5">Location</th>
                  <th className="pb-2.5">Area</th>
                  <th className="pb-2.5">Accuracy</th>
                  <th className="pb-2.5">Processing Time</th>
                  <th className="pb-2.5 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-mono">
                {projectInstances.map((project) => {
                  const matchingLoc = geographicLocations.find(
                    (g) => g.name === project.name
                  );

                  return (
                    <tr
                      key={project.id}
                      onClick={() => matchingLoc && onInspect3D(matchingLoc)}
                      className="hover:bg-white/[0.03] cursor-pointer transition-colors group"
                    >
                      <td className="py-2.5 text-slate-500">{project.id}</td>
                      <td className="py-2.5 text-white font-sans font-medium group-hover:text-cyan-300">
                        {project.name}
                      </td>
                      <td className="py-2.5 text-slate-400 font-sans">{project.location}</td>
                      <td className="py-2.5 text-slate-400">{project.area}</td>
                      <td className="py-2.5 text-cyan-400 font-bold">{project.accuracy}</td>
                      <td className="py-2.5 text-slate-400">{project.processingTime}</td>
                      <td className="py-2.5 text-right">
                        <span
                          className={`text-[9px] px-2 py-0.5 rounded-full font-sans font-medium ${
                            project.status === 'Completed'
                              ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-800/60'
                              : 'bg-sky-950/80 text-sky-300 border border-sky-800/60'
                          }`}
                        >
                          {project.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="text-[9px] text-slate-500 font-mono flex items-center justify-between border-t border-white/5 pt-2">
            <span>Displaying 4 active project instances</span>
            <button
              onClick={onOpenExport}
              className="text-cyan-400 hover:text-cyan-300 cursor-pointer flex items-center gap-1 font-semibold"
            >
              <Download className="w-3 h-3" /> Export CSV
            </button>
          </div>
        </div>

        {/* Recent Activity Feed (3 cols) */}
        <div className="lg:col-span-3 bg-white/[0.03] border border-white/10 rounded-2xl p-6 flex flex-col justify-between shadow-sm backdrop-blur-xl relative overflow-hidden group">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
              Recent Activity
            </h2>
            <button
              onClick={onOpenExport}
              className="text-[10px] font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-0.5 cursor-pointer"
            >
              View All <span className="text-xs">→</span>
            </button>
          </div>

          {/* Timeline Items */}
          <div className="space-y-3.5 my-auto relative pl-4 border-l border-white/10 text-xs">
            {recentActivityFeed.map((activity) => (
              <div key={activity.id} className="relative group">
                <span
                  className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full ring-4 ring-[#020617]"
                  style={{
                    backgroundColor: activity.indicatorColor,
                    boxShadow:
                      activity.indicatorColor === '#00f2fe'
                        ? '0 0 8px #00f2fe'
                        : undefined,
                  }}
                />
                <p className="text-slate-200 font-medium leading-tight group-hover:text-cyan-300 transition-colors">
                  {activity.title}
                </p>
                <span className="text-[10px] text-slate-500 font-mono">{activity.timestamp}</span>
              </div>
            ))}
          </div>

          <div className="text-[9px] text-slate-500 font-mono text-center border-t border-white/5 pt-2">
            System health: All nodes operational
          </div>
        </div>
      </section>
    </div>
  );
};