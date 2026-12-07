import { useMemo, useState } from 'react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { HelpTip } from '../../components/HelpTip.jsx';
import { Tooltip as UiTooltip, TooltipContent, TooltipTrigger } from '../../components/ui/tooltip.jsx';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card.jsx';
import { filterDailyRows } from './dateRange.js';
import { dayLabel, money, number, percent } from './format.js';

const measures = {
  requests: { label: 'Requests', key: 'requests', color: '#147d64', format: number },
  errors: { label: 'Errors', key: 'errors', color: '#d17758', format: number },
  spend: { label: 'Spend', key: 'costUsd', color: '#7567cc', format: money },
  reliability: { label: 'Error rate', key: 'errorRate', color: '#c18a39', format: percent }
};

export function UsageTrendChart({ daily, dateFrom, dateTo }) {
  const [metric, setMetric] = useState('requests');
  const current = measures[metric];
  const chartData = useMemo(() => filterDailyRows(daily, dateFrom, dateTo), [daily, dateFrom, dateTo]);
  const windowLabel = dateFrom && dateTo
    ? `${dayLabel(dateFrom)} – ${dayLabel(dateTo)}`
    : dateFrom
      ? `From ${dayLabel(dateFrom)}`
      : dateTo
        ? `Through ${dayLabel(dateTo)}`
        : 'All available dates';
  return <Card className="chart-card">
    <CardHeader className="chart-card-header">
      <div><CardDescription>USAGE OVER TIME · {windowLabel}</CardDescription><CardTitle>Daily service trend</CardTitle></div>
      <div className="chart-switcher" role="group" aria-label="Choose chart metric">
        {Object.entries(measures).map(([key, item]) => <UiTooltip key={key}><TooltipTrigger asChild><button type="button" className={metric === key ? 'chart-switch active' : 'chart-switch'} onClick={() => setMetric(key)} aria-pressed={metric === key}>{item.label}</button></TooltipTrigger><TooltipContent>Show daily {item.label.toLowerCase()} for the selected date range.</TooltipContent></UiTooltip>)}
      </div>
    </CardHeader>
    <CardContent className="chart-card-content">
      {chartData.length ? <div className="chart-area"><ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <defs><linearGradient id="usageFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={current.color} stopOpacity={0.2}/><stop offset="92%" stopColor={current.color} stopOpacity={0.01}/></linearGradient></defs>
          <CartesianGrid stroke="#edf0ee" vertical={false}/>
          <XAxis dataKey="date" tickFormatter={dayLabel} tickLine={false} axisLine={false} interval="preserveStartEnd" minTickGap={30} tick={{ fill: '#8a9690', fontSize: 11}}/>
          <YAxis tickFormatter={metric === 'reliability' ? (value) => `${(value * 100).toFixed(1)}%` : (value) => metric === 'spend' ? `$${Math.round(value)}` : number(value)} tickLine={false} axisLine={false} width={52} tick={{ fill: '#8a9690', fontSize: 10}}/>
          <Tooltip labelFormatter={dayLabel} formatter={(value) => [current.format(value), current.label]} contentStyle={{ border: '1px solid #e7ebe8', borderRadius: 12, boxShadow: '0 10px 30px #253b2c14', fontSize: 12 }}/>
          <Area type="monotone" dataKey={current.key} stroke={current.color} strokeWidth={2.5} fill="url(#usageFill)" activeDot={{ r: 4, strokeWidth: 2, fill: '#fff' }} animationDuration={350}/>
        </AreaChart>
      </ResponsiveContainer></div> : <div className="chart-empty">No daily usage for {windowLabel.toLowerCase()} with this service filter.</div>}
      <div className="chart-caption"><span><i style={{ background: current.color }}/>{current.label}<HelpTip label={`About ${current.label.toLowerCase()} chart`}>Use the controls above to switch the plotted daily metric. Hover over the chart to inspect a day.</HelpTip></span><span>{chartData.length} {chartData.length === 1 ? 'day' : 'days'} in view</span></div>
    </CardContent>
  </Card>;
}
