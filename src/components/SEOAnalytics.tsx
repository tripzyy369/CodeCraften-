'use client';

import { motion } from 'framer-motion';
import { TrendingUp, Eye, MousePointer, Users, Search, BarChart3, Globe, Target } from 'lucide-react';

export default function SEOAnalytics() {
  const metrics = [
    {
      icon: Eye,
      label: 'Impressions',
      value: '2.4M',
      change: '+12.5%',
      color: 'from-blue-500 to-blue-600',
      bgColor: 'from-blue-500/10 to-blue-600/10',
      borderColor: 'border-blue-400/30'
    },
    {
      icon: MousePointer,
      label: 'Clicks',
      value: '48.2K',
      change: '+8.3%',
      color: 'from-green-500 to-green-600',
      bgColor: 'from-green-500/10 to-green-600/10',
      borderColor: 'border-green-400/30'
    },
    {
      icon: Target,
      label: 'CTR',
      value: '2.01%',
      change: '+0.3%',
      color: 'from-purple-500 to-purple-600',
      bgColor: 'from-purple-500/10 to-purple-600/10',
      borderColor: 'border-purple-400/30'
    },
    {
      icon: TrendingUp,
      label: 'Rankings',
      value: 'Top 3',
      change: '+5',
      color: 'from-orange-500 to-orange-600',
      bgColor: 'from-orange-500/10 to-orange-600/10',
      borderColor: 'border-orange-400/30'
    }
  ];

  const chartData = [
    { month: 'Jan', impressions: 1.8, clicks: 35, ctr: 1.9 },
    { month: 'Feb', impressions: 2.1, clicks: 42, ctr: 2.0 },
    { month: 'Mar', impressions: 2.3, clicks: 46, ctr: 2.0 },
    { month: 'Apr', impressions: 2.4, clicks: 48, ctr: 2.0 },
    { month: 'May', impressions: 2.6, clicks: 52, ctr: 2.0 },
    { month: 'Jun', impressions: 2.4, clicks: 48, ctr: 2.0 }
  ];

  const maxImpressions = Math.max(...chartData.map(d => d.impressions));
  const maxClicks = Math.max(...chartData.map(d => d.clicks));

  return (
    <div className="relative w-full h-96 flex flex-col space-y-6">
      {/* Metrics Cards */}
      <div className="grid grid-cols-2 gap-4">
        {metrics.map((metric, index) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className={`relative p-4 rounded-xl bg-gradient-to-br ${metric.bgColor} backdrop-blur-sm border ${metric.borderColor} shadow-lg group hover:shadow-xl transition-all duration-300`}
            whileHover={{ scale: 1.05, y: -2 }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg bg-gradient-to-br ${metric.color} shadow-md`}>
                  <metric.icon className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-medium">{metric.label}</p>
                  <p className="text-lg font-bold text-foreground">{metric.value}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-xs font-semibold ${metric.change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                  {metric.change}
                </p>
              </div>
            </div>
            
            {/* Animated background glow */}
            <motion.div
              className={`absolute inset-0 rounded-xl bg-gradient-to-br ${metric.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
              initial={{ scale: 0.8 }}
              whileHover={{ scale: 1 }}
            />
          </motion.div>
        ))}
      </div>

      {/* Performance Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="flex-1 bg-gradient-to-br from-background/50 to-primary/5 backdrop-blur-sm rounded-xl border border-border/50 p-4 shadow-lg"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <BarChart3 className="w-5 h-5 text-primary" />
            <h3 className="text-sm font-semibold text-foreground">Performance Trend</h3>
          </div>
          <div className="flex items-center space-x-4 text-xs text-muted-foreground">
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span>Impressions</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Clicks</span>
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="relative h-32">
          <svg className="w-full h-full" viewBox="0 0 300 100">
            {/* Grid lines */}
            {[0, 25, 50, 75, 100].map((y, i) => (
              <line
                key={i}
                x1="0"
                y1={y}
                x2="300"
                y2={y}
                stroke="currentColor"
                strokeWidth="0.5"
                className="text-border/30"
              />
            ))}

            {/* Impressions line */}
            <motion.polyline
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, delay: 0.6 }}
              points={chartData.map((d, i) => 
                `${(i * 50) + 25},${100 - (d.impressions / maxImpressions) * 80}`
              ).join(' ')}
              fill="none"
              stroke="url(#impressionsGradient)"
              strokeWidth="2"
              className="drop-shadow-sm"
            />

            {/* Clicks line */}
            <motion.polyline
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, delay: 0.8 }}
              points={chartData.map((d, i) => 
                `${(i * 50) + 25},${100 - (d.clicks / maxClicks) * 80}`
              ).join(' ')}
              fill="none"
              stroke="url(#clicksGradient)"
              strokeWidth="2"
              className="drop-shadow-sm"
            />

            {/* Data points */}
            {chartData.map((d, i) => (
              <motion.circle
                key={`impressions-${i}`}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3, delay: 0.6 + (i * 0.1) }}
                cx={(i * 50) + 25}
                cy={100 - (d.impressions / maxImpressions) * 80}
                r="3"
                fill="rgb(59 130 246)"
                className="drop-shadow-sm"
              />
            ))}

            {chartData.map((d, i) => (
              <motion.circle
                key={`clicks-${i}`}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3, delay: 0.8 + (i * 0.1) }}
                cx={(i * 50) + 25}
                cy={100 - (d.clicks / maxClicks) * 80}
                r="3"
                fill="rgb(34 197 94)"
                className="drop-shadow-sm"
              />
            ))}

            {/* Month labels */}
            {chartData.map((d, i) => (
              <text
                key={i}
                x={(i * 50) + 25}
                y="95"
                textAnchor="middle"
                className="text-xs fill-muted-foreground"
              >
                {d.month}
              </text>
            ))}

            <defs>
              <linearGradient id="impressionsGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgb(59 130 246)" stopOpacity="0.8" />
                <stop offset="100%" stopColor="rgb(59 130 246)" stopOpacity="0.3" />
              </linearGradient>
              <linearGradient id="clicksGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgb(34 197 94)" stopOpacity="0.8" />
                <stop offset="100%" stopColor="rgb(34 197 94)" stopOpacity="0.3" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </motion.div>

      {/* Floating SEO Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {[
          { icon: Search, x: 10, y: 20, delay: 1.0 },
          { icon: Globe, x: 85, y: 15, delay: 1.2 },
          { icon: Users, x: 15, y: 80, delay: 1.4 },
          { icon: TrendingUp, x: 80, y: 85, delay: 1.6 }
        ].map((element, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0, rotate: -180 }}
            animate={{ 
              opacity: [0, 0.6, 0],
              scale: [0, 1, 0],
              rotate: 0
            }}
            transition={{ 
              duration: 3,
              repeat: Infinity,
              delay: element.delay,
              ease: "easeInOut"
            }}
            className="absolute w-8 h-8 bg-primary/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-primary/30"
            style={{
              left: `${element.x}%`,
              top: `${element.y}%`,
              transform: 'translate(-50%, -50%)'
            }}
          >
            <element.icon className="w-4 h-4 text-primary" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
