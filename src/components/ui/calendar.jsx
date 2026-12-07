import { DayPicker } from 'react-day-picker';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../../lib/utils.js';

export function Calendar({ className, ...props }) {
  return <DayPicker
    className={cn('ui-calendar', className)}
    classNames={{
      months: 'calendar-months', month: 'calendar-month', month_caption: 'calendar-caption',
      dropdowns: 'calendar-dropdowns', nav: 'calendar-nav', button_previous: 'calendar-nav-button calendar-prev',
      button_next: 'calendar-nav-button calendar-next', month_grid: 'calendar-grid', weekdays: 'calendar-weekdays',
      weekday: 'calendar-weekday', week: 'calendar-week', day: 'calendar-day', day_button: 'calendar-day-button',
      selected: 'calendar-selected', range_start: 'calendar-range-start', range_end: 'calendar-range-end',
      range_middle: 'calendar-range-middle', today: 'calendar-today', outside: 'calendar-outside',
      disabled: 'calendar-disabled', hidden: 'calendar-hidden'
    }}
    components={{ PreviousMonthButton: (buttonProps) => <button {...buttonProps}><ChevronLeft size={15} /></button>, NextMonthButton: (buttonProps) => <button {...buttonProps}><ChevronRight size={15} /></button> }}
    {...props}
  />;
}
