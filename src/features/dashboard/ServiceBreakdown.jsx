import { useState } from 'react';
import { AlertTriangle, ChevronLeft, ChevronRight, Search, X } from 'lucide-react';
import { HelpTip } from '../../components/HelpTip.jsx';
import { Badge } from '../../components/ui/badge.jsx';
import { Button } from '../../components/ui/button.jsx';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card.jsx';
import { Input } from '../../components/ui/input.jsx';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select.jsx';
import { money, number, percent } from './format.js';

function getPageItems(page, totalPages) {
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, index) => index + 1);
  const pages = new Set([1, totalPages, page - 1, page, page + 1].filter((item) => item >= 1 && item <= totalPages));
  const items = [];
  let previous = 0;
  for (const value of [...pages].sort((a, b) => a - b)) {
    if (value - previous > 1) items.push(`ellipsis-${value}`);
    items.push(value);
    previous = value;
  }
  return items;
}

export function ServiceBreakdown({ services, search, onSearchChange, insight, loading, error, page, limit, totalCount, totalPages, onPageChange, onLimitChange }) {
  const [dismissedInsight, setDismissedInsight] = useState('');
  const insightKey = insight ? `${insight.service}:${insight.errorRate.toFixed(6)}` : '';
  const showInsight = insight && insightKey !== dismissedInsight;

  return <Card className="service-card">
    <CardHeader className="service-card-header">
      <div><CardDescription>SERVICE BREAKDOWN</CardDescription><CardTitle>Where to look first</CardTitle></div>
      <div className="service-search"><div className="service-search-input"><Search size={15}/><Input type="search" placeholder="Search services" value={search} onChange={(event) => onSearchChange(event.target.value)} aria-label="Search services"/></div><HelpTip label="About service search" side="left">Search narrows this table only. The service and date filters update the full dashboard.</HelpTip></div>
    </CardHeader>
    {showInsight && <aside className="service-insight">
      <span className="service-insight-icon"><AlertTriangle size={15}/></span>
      <div><strong>{insight.service} is above the review threshold</strong><span>{percent(insight.errorRate)} of requests failed in this date range. Review starts at 1%.</span></div>
      <HelpTip label="About this reliability alert">Error rate is failed requests divided by total requests. This flags a service to review; it does not identify the cause.</HelpTip>
      <Button variant="ghost" size="icon" className="dismiss-insight" aria-label="Dismiss reliability alert" title="Dismiss alert" onClick={() => setDismissedInsight(insightKey)}><X size={15}/></Button>
    </aside>}
    <CardContent className="service-card-content">
      <div className="table-scroll"><table className="service-table">
        <thead><tr>
          <th>Service</th>
          <th>Requests <HelpTip label="About requests">Total requests recorded for this service in the selected range.</HelpTip></th>
          <th>Error rate <HelpTip label="About error rate">Failed requests divided by total requests.</HelpTip></th>
          <th>p95 latency <HelpTip label="About p95 latency">95th percentile response time in milliseconds. A dash means no measurement was provided.</HelpTip></th>
          <th>Spend <HelpTip label="About spend">Sum of valid cost values for this service in the selected range.</HelpTip></th>
          <th>Status <HelpTip label="About status">Review means the service error rate is at least 1%.</HelpTip></th>
        </tr></thead>
        <tbody>{services.map((item) => {
          const watch = item.errorRate >= 0.01;
          return <tr key={item.service}>
            <td><span className={watch ? 'service-indicator service-indicator-warning' : 'service-indicator'}/><span className="service-name">{item.service}</span></td>
            <td className="numeric-cell">{number(item.requests)}</td>
            <td><span className={watch ? 'error-rate error-rate-warning' : 'error-rate'}>{percent(item.errorRate)}</span></td>
            <td className="numeric-cell">{item.p95Ms == null ? '—' : `${Math.round(item.p95Ms)} ms`}</td>
            <td className="numeric-cell">{money(item.costUsd)}</td>
            <td><Badge variant={watch ? 'warning' : 'secondary'}>{watch ? 'Review' : 'On track'}</Badge></td>
          </tr>;
        })}
        {loading && <tr><td colSpan="6" className="table-empty">Loading service results…</td></tr>}
        {!loading && !error && services.length === 0 && <tr><td colSpan="6" className="table-empty">No services match these filters.</td></tr>}
        {error && <tr><td colSpan="6" className="table-empty">Could not load service results: {error}</td></tr>}</tbody>
      </table></div>
      <div className="service-pagination">
        <span className="pagination-count">{totalCount === 0 ? 'No services' : `Showing ${(page - 1) * limit + 1}–${Math.min(page * limit, totalCount)} of ${totalCount}`}</span>
        <div className="pagination-controls">
          <label className="page-size-control"><span>Rows per page</span>
            <Select value={String(limit)} onValueChange={(value) => onLimitChange(Number(value))}>
              <SelectTrigger aria-label="Rows per page"><SelectValue /></SelectTrigger>
              <SelectContent>{[5, 10, 20, 50].map((size) => <SelectItem key={size} value={String(size)}>{size}</SelectItem>)}</SelectContent>
            </Select>
          </label>
          <nav className="pagination-pages" aria-label="Service table pages">
            <Button variant="outline" size="icon" aria-label="Previous page" disabled={loading || page <= 1} onClick={() => onPageChange(page - 1)}><ChevronLeft size={14}/></Button>
            {getPageItems(page, totalPages).map((item) => typeof item === 'number'
              ? <Button key={item} variant={item === page ? 'secondary' : 'ghost'} size="sm" className="page-number" aria-label={`Page ${item}`} aria-current={item === page ? 'page' : undefined} disabled={loading} onClick={() => onPageChange(item)}>{item}</Button>
              : <span className="page-ellipsis" key={item} aria-hidden="true">…</span>)}
            <Button variant="outline" size="icon" aria-label="Next page" disabled={loading || page >= totalPages} onClick={() => onPageChange(page + 1)}><ChevronRight size={14}/></Button>
          </nav>
        </div>
      </div>
    </CardContent>
  </Card>;
}
