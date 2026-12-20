import '../styles/seasonal-snow.scss';

// Four different sixfold crystals, drawn one ray at a time.
const crystalPatterns = [
  'M16 16V2 M16 9L11 5 M16 9L21 5',
  'M16 16V2 M16 7L12 3 M16 7L20 3 M16 12L9 6 M16 12L23 6',
  'M16 16V11 L12 7 L16 2 L20 7 L16 11',
  'M16 16V2 M16 8L22.93 12 M16 5L13 3 M16 5L19 3',
];

// [left (%), size (px), pattern index, initial progress, sway (px), sway period (s)]
const flakes = [
  [3, 14, 0, 0.42, 18, 5],
  [9, 8, 0, 0.71, 12, 4],
  [15, 22, 1, 0.17, 26, 7],
  [21, 16, 2, 0.76, 19, 5],
  [29, 10, 0, 0.33, 14, 4],
  [36, 20, 3, 0.08, 24, 6],
  [43, 12, 2, 0.77, 16, 5],
  [52, 22, 1, 0.47, 28, 8],
  [61, 17, 3, 0.31, 21, 7],
  [69, 9, 0, 0.76, 11, 4],
  [76, 15, 1, 0.52, 18, 6],
  [84, 19, 2, 0.72, 22, 7],
  [91, 11, 3, 0.13, 14, 5],
  [96, 18, 0, 0.63, 23, 6],
  [25, 8, 0, 0.86, 12, 4],
  [47, 16, 1, 0.52, 20, 6],
  [65, 12, 2, 0.86, 16, 5],
  [88, 21, 3, 0.27, 24, 7],
];

export default function SeasonalSnow() {
  return (
    <div className='seasonal-snow' aria-hidden='true'>
      {flakes.map(([left, size, pattern, progress, sway, period], index) => {
        // Small crystals fall faster; large fluffy ones float slowly.
        const duration = 12 + (size - 8) * 1.5;

        return (
          <span
            key={index}
            className='seasonal-snow__flake'
            style={{
              '--flake-left': `${left}%`,
              '--flake-size': `${size}px`,
              '--flake-duration': `${duration}s`,
              '--flake-delay': `-${duration * progress}s`,
              '--flake-sway': `${sway}px`,
              '--flake-sway-period': `${period}s`,
              '--flake-sway-delay': `-${period * progress}s`,
            }}
          >
            <svg
              viewBox='0 0 32 32'
              fill='none'
              stroke='currentColor'
              strokeWidth={size <= 12 ? 2.5 : 1.8}
              strokeLinecap='round'
              strokeLinejoin='round'
              focusable='false'
            >
              {[0, 60, 120, 180, 240, 300].map((angle) => (
                <path
                  key={angle}
                  d={crystalPatterns[pattern]}
                  transform={`rotate(${angle} 16 16)`}
                />
              ))}
            </svg>
          </span>
        );
      })}
    </div>
  );
}
