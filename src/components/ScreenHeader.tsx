interface Props {
  title: string;
  right?: React.ReactNode;
}

export default function ScreenHeader({ title, right }: Props) {
  return (
    <div className="screen-header" style={{ position: 'relative' }}>
      <span>{title}</span>
      {right ? (
        <div style={{ position: 'absolute', right: 14, top: 12 }}>{right}</div>
      ) : null}
    </div>
  );
}
