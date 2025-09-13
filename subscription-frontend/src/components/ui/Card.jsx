import clsx from 'clsx';

export function Card({ className, children }) {
  return (
    <div className={clsx('rounded-lg border border-slate-200 bg-white p-4 shadow-card dark:border-slate-800 dark:bg-slate-900', className)}>
      {children}
    </div>
  );
}

export function CardHeader({ className, children }) {
  return <div className={clsx('mb-3 flex items-center justify-between', className)}>{children}</div>;
}

export function CardTitle({ className, children }) {
  return <h3 className={clsx('text-lg font-semibold', className)}>{children}</h3>;
}

export function CardContent({ className, children }) {
  return <div className={clsx('space-y-3', className)}>{children}</div>;
}

