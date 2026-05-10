import type { ReactNode } from 'react';

interface Props {
  title?: string;
  right?: ReactNode;
  children: ReactNode;
  className?: string;
}

export default function Card({ title, right, children, className }: Props) {
  return (
    <section className={`card ${className ?? ''}`}>
      {(title || right) && (
        <div className="between" style={{ marginBottom: 12 }}>
          {title ? <h3 className="card-title" style={{ margin: 0 }}>{title}</h3> : <span />}
          {right}
        </div>
      )}
      {children}
    </section>
  );
}
