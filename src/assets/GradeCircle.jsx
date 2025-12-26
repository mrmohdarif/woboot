export function GradeCircle({ grade }) {
  const getColor = (grade) => {
    if (grade === 'A') return '#22c55e'; // green
    if (grade === 'B' || grade === 'C') return '#f97316'; // orange
    return '#ef4444'; // red
  };

  const size = 20; // 🔥 ICON SIZE
  const radius = 8;
  const stroke = 2;
  const center = size / 2;
  const circumference = 2 * Math.PI * radius;

  const percentMap = {
    A: 75,
    B: 75,
    C: 50,
    D: 75,
    F: 75,
  };

  const percent = percentMap[grade] ?? 50;
  const offset = circumference - (percent / 100) * circumference;

  return (
    <div className="grade-circle">
      <svg width={size} height={size}>
        {/* background ring */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          stroke="#e5e7eb"
          strokeWidth={stroke}
          fill="none"
        />

        {/* progress ring */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          stroke={getColor(grade)}
          strokeWidth={stroke}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform={`rotate(-90 ${center} ${center})`}
        />
      </svg>

      <span className="grade-text">{grade}</span>
    </div>
  );
}
