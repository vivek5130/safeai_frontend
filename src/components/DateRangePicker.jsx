import { useMemo, useState } from 'react';
import { format } from 'date-fns';
import { CalendarDays, ChevronDown } from 'lucide-react';
import { Button } from './ui/button.jsx';
import { Calendar } from './ui/calendar.jsx';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover.jsx';
import { parseLocalDate, toIsoLocalDate } from '../features/dashboard/dateRange.js';

export function DateRangePicker({ from, to, onChange }) {
  const [open, setOpen] = useState(false);
  const range = useMemo(() => ({ from: parseLocalDate(from), to: parseLocalDate(to) }), [from, to]);
  const [draft, setDraft] = useState(range);
  const hasPartialRange = Boolean(draft.from) !== Boolean(draft.to);
  const label = from && to
    ? `${format(parseLocalDate(from), 'MMM d, yyyy')} – ${format(parseLocalDate(to), 'MMM d, yyyy')}`
    : from
      ? `${format(parseLocalDate(from), 'MMM d, yyyy')} – Choose end date`
      : 'All dates';

  function handleOpenChange(nextOpen) {
    if (nextOpen) setDraft(range);
    setOpen(nextOpen);
  }

  function applyRange() {
    onChange({
      from: toIsoLocalDate(draft.from),
      to: toIsoLocalDate(draft.to)
    });
    setOpen(false);
  }

  return <div className="date-range-control">
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <Button variant="outline" className="date-range-button" aria-label="Choose date range" aria-expanded={open}>
          <CalendarDays size={16} /><span>{label}</span><ChevronDown className="date-range-chevron" size={15} />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="date-range-popover" align="end">
        <div className="date-range-heading"><div><strong>Choose date range</strong><span>Select dates, then apply your filter</span></div></div>
        <Calendar mode="range" selected={draft} onSelect={setDraft} numberOfMonths={2} defaultMonth={draft.from ?? new Date()} showOutsideDays />
        <div className="date-range-footer"><span>{draft.from ? format(draft.from, 'MMM d, yyyy') : 'Start'} <b>→</b> {draft.to ? format(draft.to, 'MMM d, yyyy') : 'End'}</span><span>{hasPartialRange ? 'Choose an end date to continue' : 'Dates use local calendar days'}</span></div>
        <div className="date-range-actions">
          <Button variant="ghost" size="sm" onClick={() => setDraft({ from: undefined, to: undefined })}>Clear range</Button>
          <div><Button variant="outline" size="sm" onClick={() => setOpen(false)}>Cancel</Button><Button size="sm" disabled={hasPartialRange} onClick={applyRange}>Apply range</Button></div>
        </div>
      </PopoverContent>
    </Popover>
  </div>;
}
