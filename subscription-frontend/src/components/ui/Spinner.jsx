export default function Spinner({ size = 24, className = '' }) {
  const dimension = typeof size === 'number' ? `${size}px` : size;
  return (
    <span
      className={`inline-block animate-spin rounded-full border-2 border-slate-300 border-t-slate-900 dark:border-slate-700 dark:border-t-slate-100 ${className}`}
      style={{ width: dimension, height: dimension }}
    />
  );
}

