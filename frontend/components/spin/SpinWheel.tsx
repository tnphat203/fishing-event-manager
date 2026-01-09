"use client";

type Props = {
  items: string[];
  rotation: number;
};

const COLORS = [
  "#fde68a",
  "#bfdbfe",
  "#bbf7d0",
  "#fecaca",
  "#ddd6fe",
  "#fed7aa",
];

export default function SpinWheel({ items, rotation }: Props) {
  const size = 300;
  const radius = size / 2;
  const slice = 360 / items.length;

  const background = `conic-gradient(
    ${items
      .map((_, i) => {
        const start = i * slice;
        const end = (i + 1) * slice;
        return `${COLORS[i % COLORS.length]} ${start}deg ${end}deg`;
      })
      .join(",")}
  )`;

  return (
    <div className="relative">
      {/* Mũi tên */}
      <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-3xl z-10">
        🔻
      </div>

      <div
        className="relative rounded-full border-4 border-gray-400 transition-transform duration-[1500ms] ease-out"
        style={{
          width: size,
          height: size,
          background,
          transform: `rotate(${rotation}deg)`,
        }}
      >
        {items.map((item, i) => {
          const angle = i * slice + slice / 2;

          return (
            <div
              key={i}
              className="absolute left-1/2 top-1/2"
              style={{
                transform: `
                  rotate(${angle}deg)
                  translate(0, -${radius * 0.75}px)
                  rotate(-${angle}deg)
                `,
              }}
            >
              <span className="block text-sm font-semibold text-gray-800 whitespace-nowrap">
                {item}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
