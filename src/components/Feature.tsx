interface Props { title: string; description: string; }
export default function Feature({ title, description }: Props) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#0f131b] ring-1 ring-black/20 p-5 shadow-[0_10px_30px_rgba(0,0,0,.35)]">
      <h3 className="text-zinc-100 font-medium">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-zinc-400">{description}</p>
    </div>
  );
}
