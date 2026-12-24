import dayjs from 'dayjs';

export function formatVietnamDate(value?: string | Date | null): string {
  if (!value) return '—';
  const parsed = dayjs(value);
  return parsed.isValid() ? parsed.format('DD/MM/YYYY') : '—';
}

export function formatVietnamDateTime(value?: string | Date | null): string {
  if (!value) return '—';
  const parsed = dayjs(value);
  return parsed.isValid() ? parsed.format('DD/MM/YYYY HH:mm:ss') : '—';
}
