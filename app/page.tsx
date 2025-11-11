import Navbar from "@/components/Navbar";
import Section from "@/components/Section";

const pages = Array.from({ length: 11 }, (_, i) => i + 1);

export default function Page() {
  return (
    <>
      <Navbar />
      {pages.map(n => (
        <Section key={n} id={`p${n}`}>
          <div className="rounded-2xl overflow-hidden shadow-sm border bg-white">
            <img
              src={`/bulten/${n}.svg`}
              alt={`Bülten Sayfa ${n}`}
              loading={n === 1 ? "eager" : "lazy"}
              className="w-full h-auto block"
            />
          </div>
        </Section>
      ))}
      <footer className="py-10 text-center text-xs opacity-70">
        © {new Date().getFullYear()} Aydın Valiliği Bülten
      </footer>
    </>
  );
}
