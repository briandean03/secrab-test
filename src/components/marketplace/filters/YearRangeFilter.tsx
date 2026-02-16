interface Props {
  startYear: number | null;
  endYear: number | null;
  onYearChange: (start: number | null, end: number | null) => void;
}

const currentYear = new Date().getFullYear();
const years = Array.from({ length: currentYear - 1969 }, (_, i) => currentYear - i);

export default function YearRangeFilter({ startYear, endYear, onYearChange }: Props) {
  return (
    <div className="space-y-2">
      <h3 className="font-medium text-gray-900">Year Range</h3>
      <div className="grid grid-cols-2 gap-2">
        <select
          value={startYear || ''}
          onChange={(e) => onYearChange(e.target.value ? Number(e.target.value) : null, endYear)}
          className="rounded-md border-gray-300 text-sm"
        >
          <option value="">From</option>
          {years.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
        <select
          value={endYear || ''}
          onChange={(e) => onYearChange(startYear, e.target.value ? Number(e.target.value) : null)}
          className="rounded-md border-gray-300 text-sm"
        >
          <option value="">To</option>
          {years.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}