import { useMemo } from 'react';

export default function ContributionGraph() {
  const cells = useMemo(() => {
    const data: number[] = [];
    for (let i = 0; i < 364; i++) {
      const rand = Math.random();
      if (rand < 0.3) data.push(0);
      else if (rand < 0.55) data.push(1);
      else if (rand < 0.75) data.push(2);
      else if (rand < 0.9) data.push(3);
      else data.push(4);
    }
    return data;
  }, []);

  const getColor = (level: number) => {
    switch (level) {
      case 0: return 'bg-dark-700';
      case 1: return 'bg-accent-green/25';
      case 2: return 'bg-accent-green/50';
      case 3: return 'bg-accent-green/75';
      case 4: return 'bg-accent-green';
      default: return 'bg-dark-700';
    }
  };

  // Organize into weeks (columns of 7)
  const weeks: number[][] = [];
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7));
  }

  return (
    <div className="flex gap-[2px] overflow-hidden">
      {weeks.map((week, wi) => (
        <div key={wi} className="flex flex-col gap-[2px]">
          {week.map((level, di) => (
            <div
              key={di}
              className={`w-[7px] h-[7px] rounded-[2px] ${getColor(level)}`}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
