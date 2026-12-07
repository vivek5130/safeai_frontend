import { useEffect, useRef, useState } from 'react';
import { Activity, AlertTriangle, CircleDollarSign, RotateCcw } from 'lucide-react';
import { getDashboard, getServiceSummary, getServices } from '../../api/client.js';
import { DateRangePicker } from '../../components/DateRangePicker.jsx';
import { HelpTip } from '../../components/HelpTip.jsx';
import { Button } from '../../components/ui/button.jsx';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card.jsx';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select.jsx';
import { ServiceBreakdown } from './ServiceBreakdown.jsx';
import { UsageTrendChart } from './UsageTrendChart.jsx';
import { money, number, percent } from './format.js';

const initialFilters = { service: '', dateFrom: '2026-10-01', dateTo: '2026-10-30' };

function MetricCard({ label, value, detail, tip, icon: Icon, tone = 'default' }) {
  return <Card className={`metric-card metric-${tone}`}>
    <CardContent className="metric-content">
      <div className="metric-topline"><span className="metric-label-group">{label}<HelpTip label={`About ${label.toLowerCase()}`}>{tip}</HelpTip></span><span className="metric-icon"><Icon size={16} /></span></div>
      <strong className="metric-value">{value}</strong>
      <span className="metric-detail">{detail}</span>
    </CardContent>
  </Card>;
}

function LoadingState() {
  return <div className="dashboard-loading" aria-label="Loading service usage">
    <div className="skeleton-grid">{[1, 2, 3].map((item) => <div className="skeleton metric-skeleton" key={item} />)}</div>
    <div className="skeleton chart-skeleton" /><div className="skeleton table-skeleton" />
  </div>;
}

export function Dashboard() {
  const [filters, setFilters] = useState(initialFilters);
  const [search, setSearch] = useState('');
  const [services, setServices] = useState([]);
  const [serviceRows, setServiceRows] = useState([]);
  const [data, setData] = useState(null);
  const [pageInfo, setPageInfo] = useState(null);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [status, setStatus] = useState('loading');
  const [tableStatus, setTableStatus] = useState('loading');
  const [error, setError] = useState('');
  const [tableError, setTableError] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const summaryRequestId = useRef(0);

  useEffect(() => {
    getServices().then(setServices).catch((reason) => setError(reason.message));
  }, []);

  useEffect(() => {
    let active = true;
    setStatus('loading');
    setError('');
    getDashboard(filters)
      .then((result) => {
        if (active) {
          setData(result);
          setStatus('ready');
        }
      })
      .catch((reason) => {
        if (active) {
          setError(reason.message);
          setStatus('error');
        }
      });
    return () => { active = false; };
  }, [filters]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 250);
    return () => clearTimeout(timeout);
  }, [search]);

  useEffect(() => {
    let active = true;
    const requestId = ++summaryRequestId.current;
    setTableStatus('loading');
    setTableError('');
    setServiceRows([]);
    const cursor = page > 1 ? pageInfo?.pageCursors?.find((item) => item.page === page)?.cursor : undefined;
    if (page > 1 && !cursor) return undefined;
    getServiceSummary({ ...filters, search: debouncedSearch, limit, page, cursor })
      .then((result) => {
        if (active && requestId === summaryRequestId.current) {
          setServiceRows(result.data);
          setPageInfo(result.pageInfo);
          setTableStatus('ready');
        }
      })
      .catch((reason) => {
        if (active && requestId === summaryRequestId.current) {
          setTableError(reason.message);
          setTableStatus('error');
        }
      });
    return () => { active = false; };
  }, [filters, debouncedSearch, limit, page]);

  function updateDateRange({ from, to }) {
    setPage(1);
    setFilters((current) => ({ ...current, dateFrom: from, dateTo: to }));
  }

  function resetFilters() {
    setFilters({ service: '', dateFrom: '', dateTo: '' });
    setSearch('');
    setDebouncedSearch('');
    setPage(1);
  }

  return <main className="app-shell">
    <header className="app-header">
      <a className="brand" href="#" aria-label="SafeAI operations home"><span className="brand-mark">S</span><span>safeai</span></a>
    </header>

    <div className="dashboard-content">
      <section className="filter-toolbar" aria-label="Dashboard filters">
        <div className="filter-field"><span className="filter-label">SERVICE <HelpTip label="About the service filter">Choose a service to update the summary, trend chart, and service breakdown.</HelpTip></span>
          <Select value={filters.service || 'all'} onValueChange={(service) => { setPage(1); setFilters((current) => ({ ...current, service: service === 'all' ? '' : service })); }}>
            <SelectTrigger aria-label="Filter by service"><SelectValue placeholder="All services" /></SelectTrigger>
            <SelectContent><SelectItem value="all">All services</SelectItem>{services.map((service) => <SelectItem key={service} value={service}>{service}</SelectItem>)}</SelectContent>
          </Select>
        </div>
        <div className="filter-field date-filter-field"><span className="filter-label">DATE RANGE <HelpTip label="About the date range">Choose a start and end date, then select Apply range to update the dashboard.</HelpTip></span>
          <DateRangePicker from={filters.dateFrom} to={filters.dateTo} onChange={updateDateRange} />
        </div>
        <Button variant="ghost" className="reset-filters" onClick={resetFilters} title="Clear the service, date, and search filters"><RotateCcw size={14} /> Reset</Button>
      </section>

      {status === 'error' && <Card className="error-card"><AlertTriangle size={18} /><div><strong>Dashboard data could not be loaded</strong><span>{error}. Check that the API is running and the database is seeded.</span></div></Card>}
      {status === 'loading' && <LoadingState />}
      {status === 'ready' && <>
        <section className="metric-grid" aria-label="Usage summary">
          <MetricCard label="Total requests" value={number(data.summary.requests)} detail="Across selected services and dates" tip="Sum of recorded requests in the selected service and date range." icon={Activity} />
          <MetricCard label="Error rate" value={percent(data.summary.errorRate)} detail={`${number(data.summary.errors)} failed requests`} tip="Failed requests divided by total requests for the selected range." icon={AlertTriangle} tone={data.summary.errorRate >= 0.01 ? 'warning' : 'default'} />
          <MetricCard label="Usage spend" value={money(data.summary.costUsd)} detail="Across selected services and dates" tip="Sum of valid daily cost values. Invalid negative cost entries are not counted." icon={CircleDollarSign} />
        </section>

        <UsageTrendChart daily={data.daily} dateFrom={filters.dateFrom} dateTo={filters.dateTo} />
        <ServiceBreakdown
          services={serviceRows}
          search={search}
          onSearchChange={setSearch}
          insight={serviceRows.find((item) => item.errorRate >= 0.01)}
          loading={tableStatus === 'loading'}
          error={tableError}
          page={page}
          limit={limit}
          totalCount={pageInfo?.totalCount ?? 0}
          totalPages={pageInfo?.totalPages ?? 0}
          onPageChange={setPage}
          onLimitChange={(nextLimit) => { setPage(1); setLimit(nextLimit); }}
        />
      </>}
    </div>
  </main>;
}
