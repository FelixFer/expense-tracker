export function formatDate(dateString: string): string {
  // Format: DD MMM YYYY
  // Example: 16 Oct 2025
  const date = new Date(dateString);
  return date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function formatTime(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

export const formatLocaleString = (value: number | string): string | number => {
  const num = typeof value === 'number' ? value : parseFloat(value as string);
  if (isNaN(num)) return value;

  return num.toLocaleString('id-ID');
};

export const getGreeting = (): string => {
  const hour = new Date().getHours();

  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
};
