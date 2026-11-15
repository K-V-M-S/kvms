import Image from "next/image";
import Link from "next/link";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/"
      className="group flex items-center gap-3"
      aria-label="KVMSLabs — home"
    >
      <Image
        src="/brand/kvmslabs-logo.webp"
        alt=""
        width={40}
        height={40}
        priority
        className="h-9 w-9 rounded-[10px] ring-1 ring-line transition-transform duration-500 group-hover:scale-[1.06]"
      />
      {!compact && (
        <span className="font-display text-[17px] font-normal tracking-[-0.02em] text-paper">
          KVMS<span className="text-muted">Labs</span>
        </span>
      )}
    </Link>
  );
}
