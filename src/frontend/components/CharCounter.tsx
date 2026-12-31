interface CharCounterProps {
  value: string;
  limit: number;
}

export default function CharCounter({ value, limit }: CharCounterProps) {
  const used = value.length;
  const percentage = used / limit;

  let color = "text-paper-dim";
  if (percentage >= 1) color = "text-danger";
  else if (percentage >= 0.9) color = "text-warm";

  return (
    <span className={`text-xs font-body ${color}`}>
      {used}/{limit}
    </span>
  );
}
