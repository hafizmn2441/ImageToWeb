export default function ProcessingSpinner() {
  return (
    <div className="flex justify-center items-center">
      <div className="relative w-32 h-32">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute w-4 h-4 rounded-full bg-muted"
            style={{
              left: '50%',
              top: '50%',
              transform: `rotate(${i * 45}deg) translateY(-200%)`,
              opacity: 1 - (i * 0.1),
            }}
          />
        ))}
      </div>
    </div>
  );
}
