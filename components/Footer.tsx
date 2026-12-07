import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-black px-6 py-12 text-zinc-400">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 md:flex-row">
        <p className="font-semibold text-white">
          ★ Botafogo de Futebol e Regatas
        </p>
        <Link href="/#inicio" className="hover:text-white">
          Voltar ao topo ↑
        </Link>
      </div>
    </footer>
  );
}
