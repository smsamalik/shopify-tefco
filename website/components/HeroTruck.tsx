import Image from "next/image";
import { Wordmark } from "./Logo";

export function HeroTruck({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center ${className}`}>
      <div className="flex items-end">
        <div className="relative h-28 w-20 rounded-t-xl bg-navy md:h-36 md:w-24">
          <div className="absolute left-3 right-2.5 top-4 h-9 rounded-md bg-[#7fa9d6] md:top-5 md:h-12" />
        </div>
        <div className="ms-1 flex h-36 w-[340px] items-center justify-center gap-4 rounded-r-md border-2 border-t-2 border-navy bg-white px-4 md:h-44 md:w-[460px]">
          <Image src="/brand/icon-color.png" alt="" width={56} height={53} className="shrink-0 md:h-16 md:w-16" />
          <Wordmark size="lg" />
        </div>
      </div>
      <div className="-mt-3 flex gap-[300px] md:gap-[420px]">
        <span className="h-7 w-7 rounded-full border-[6px] border-[#555c67] bg-[#22262e] md:h-8 md:w-8" />
        <span className="h-7 w-7 rounded-full border-[6px] border-[#555c67] bg-[#22262e] md:h-8 md:w-8" />
      </div>
    </div>
  );
}
