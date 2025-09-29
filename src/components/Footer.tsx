export default function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-zinc-500">© {new Date().getFullYear()} HerpMind. All rights reserved.</p>
        <nav className="flex items-center gap-5 text-sm text-zinc-400">
          <a className="hover:text-zinc-200 transition" href="#">Shipping & Returns</a>
          <a className="hover:text-zinc-200 transition" href="#">Privacy</a>
          <a className="hover:text-zinc-200 transition" href="#">Contact</a>
        </nav>
      </div>
    </footer>
  );
}
