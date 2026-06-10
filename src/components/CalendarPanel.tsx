import CalendarGrid from './CalendarGrid'
import CalendarHeader from './CalendarHeader'
import { type CalendarDay } from '../utils/calendar'

type CalendarPanelProps = {
  calendarDays: CalendarDay[]
  currentMonth: number
  currentYear: number
  highlightedDateKeys: Set<string>
  selectedDate: Date
  today: Date
  onNextMonth: () => void
  onPreviousMonth: () => void
  onSelectDate: (date: Date) => void
  onSelectMonth: (month: number) => void
  onSelectYear: (year: number) => void
}

function CalendarPanel({
  calendarDays,
  currentMonth,
  currentYear,
  highlightedDateKeys,
  selectedDate,
  today,
  onNextMonth,
  onPreviousMonth,
  onSelectDate,
  onSelectMonth,
  onSelectYear,
}: CalendarPanelProps) {
  return (
    <div className="mx-auto w-full max-w-107.5">
      <CalendarHeader
        currentMonth={currentMonth}
        currentYear={currentYear}
        onNextMonth={onNextMonth}
        onPreviousMonth={onPreviousMonth}
        onSelectMonth={onSelectMonth}
        onSelectYear={onSelectYear}
      />

      <CalendarGrid
        calendarDays={calendarDays}
        highlightedDateKeys={highlightedDateKeys}
        selectedDate={selectedDate}
        today={today}
        onSelectDate={onSelectDate}     
        />
    </div>
  )
}

export default CalendarPanel
