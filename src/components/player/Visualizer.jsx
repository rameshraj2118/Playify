export function Visualizer({ active }) {
  return (
    <div className="mt-12 flex h-24 items-end gap-2">
      {Array.from({ length: 40 }).map((_, index) => (
        <span
          key={index}
          className="w-2 rounded-full bg-acid/80"
          style={{
            height: `${18 + ((index * 17) % 68)}px`,
            animation: active ? `pulse ${0.7 + (index % 7) * 0.08}s ease-in-out infinite alternate` : 'none',
          }}
        />
      ))}
      <style>{'@keyframes pulse { from { transform: scaleY(.35); opacity:.45 } to { transform: scaleY(1); opacity:1 } }'}</style>
    </div>
  );
}
