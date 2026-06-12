const particles = Array.from({ length: 34 }, (_, index) => ({
  id: index,
  left: `${(index * 29) % 100}%`,
  top: `${(index * 47) % 100}%`,
  size: 2 + (index % 4),
  delay: `${(index % 7) * 0.7}s`,
  duration: `${7 + (index % 6)}s`,
}));

export default function Particles() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-radial-dark light:bg-[radial-gradient(circle_at_top_left,rgba(168,85,247,0.18),transparent_34%),linear-gradient(135deg,#fbf8ff,#f4ecff_52%,#ffffff)]">
      {particles.map((particle) => (
        <span
          key={particle.id}
          className="absolute rounded-full bg-purple-200/60 shadow-[0_0_18px_rgba(216,180,254,0.9)]"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
            animation: `float ${particle.duration} ease-in-out ${particle.delay} infinite`,
          }}
        />
      ))}
    </div>
  );
}
