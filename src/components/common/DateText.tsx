import {
  formatVietnamDate,
  formatVietnamDateTime,
} from '../../helpers/date.helper';

interface DateTextProps {
  value?: string | Date | null;
  showTime?: boolean;
}

export function DateText({ value, showTime = false }: DateTextProps) {
  return (
    <span>
      {showTime ? formatVietnamDateTime(value) : formatVietnamDate(value)}
    </span>
  );
}
