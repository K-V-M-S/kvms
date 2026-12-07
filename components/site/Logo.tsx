import Image from "next/image";
import Link from "next/link";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/"
      className="group flex items-center gap-1.5"
      aria-label="KVMSLabs: home"
    >
      {/* Pre-sized, because static export has no image optimizer: 128px
          covers this 56px slot at 2x, for 6KB instead of the 169KB master. */}
      <Image
        src="/brand/kvmslabs-mark-128.webp"
        alt=""
        width={56}
        height={56}
        priority
        className="h-12 w-12"
      />
      {!compact && (
        <span className="font-display text-[17px] font-normal tracking-[-0.02em] text-paper">
          KVMS<span className="text-muted">Labs</span>
        </span>
      )}
    </Link>
  );
}
