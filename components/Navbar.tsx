const items = Array.from({ length: 11 }, (_, i) => i + 1);

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b">
      <div className="container max-w-5xl flex flex-wrap gap-3 py-2 text-sm">
        {items.map(n => (
          <a key={n} href={`#p${n}`} className="px-2 py-1 rounded hover:bg-soft">
            {n}
          </a>
        ))}
      </div>
    </nav>
  );
}
