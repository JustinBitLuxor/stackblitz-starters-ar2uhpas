import clsx from 'clsx'

export const Card = ({ children, className }: {
  children: React.ReactNode; className?: string }) => (
  <div className={clsx(
    'rounded-[22px] bg-white/80 backdrop-blur-sm',
    'ring-1 ring-black/5 shadow-[0_3px_6px_rgba(0,0,0,0.06)]',
    'p-5', className)}>
    {children}
  </div>) 