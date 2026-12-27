export { cn } from 'cn';

export function displayText() {
  return 'text-primary font-display';
}

export function accentText() {
  return 'text-primary font-accent';
}

export const formatDate = (date: Date) =>
  Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Jakarta',
    month: 'short',
    year: 'numeric',
  }).format(date);

export const formatDateRange = (
  started: string,
  ended?: string,
  isOnGoing = false,
) => {
  const startDate = new Date(`${started}-01T00:00:00+07:00`);
  const endDate = ended ? new Date(`${ended}-01T00:00:00+07:00`) : undefined;

  const monthFormatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Jakarta',
    month: 'short',
    year: 'numeric',
  });

  const startMonth = monthFormatter.format(startDate).replace(/\s+\d{4}$/, '');
  const startYear = startDate.getFullYear();

  if (isOnGoing) {
    return `${startMonth} ${startYear} - Present`;
  }

  if (!endDate) {
    return formatDate(startDate);
  }

  const endMonth = monthFormatter.format(endDate).replace(/\s+\d{4}$/, '');
  const endYear = endDate.getFullYear();

  if (startYear === endYear) {
    return `${startMonth} - ${endMonth} ${endYear}`;
  }

  return `${startMonth} ${startYear} - ${endMonth} ${endYear}`;
};

export const getVideoSrc = (id: number) => `/projects/${id}/video.webm`;
export const getThumbnailSrc = (id: number) => `/projects/${id}/thumbnail.png`;
