import type { Shot } from "@/data/landingPages";
import { cn } from "@/lib/utils";

const source = (shot: Shot) => `/landing-pages/${shot.file}.webp`;

/** One screen of the product in a phone frame. `first` is for the one on the first screen: it is not held back. */
export function PhoneShot({ shot, first, className }: { shot: Shot; first?: boolean; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-[1.5rem] border-[5px] border-gray-950 bg-gray-950 shadow-[0_20px_40px_-24px_rgba(10,33,30,0.55)]", className)}>
      <img
        src={source(shot)}
        alt={shot.alt}
        width={480}
        height={shot.height ?? 935}
        loading={first ? "eager" : "lazy"}
        decoding="async"
        className="block h-auto w-full rounded-[1.1rem]"
      />
    </div>
  );
}

/** Phone screens in a row: it scrolls sideways on phones, and stands in the middle where it fits. With `enlarge`, its words name a tap that opens a screen at full size. */
export function PhoneShots({ shots, first, itemClassName, enlarge }: { shots: Shot[]; first?: boolean; itemClassName?: string; enlarge?: string }) {
  return (
    <ul className="scrollbar-none -mx-4 flex snap-x scroll-px-4 gap-4 overflow-x-auto px-4 pb-3 sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:justify-center lg:gap-5 lg:overflow-visible lg:px-0">
      {shots.map((shot) => (
        <li key={shot.file} className={cn("w-[215px] shrink-0 snap-start sm:w-[230px]", itemClassName)}>
          {enlarge ? (
            <button type="button" onClick={() => window.open(source(shot), "_blank", "noopener,noreferrer")} aria-label={enlarge} className="block w-full cursor-zoom-in">
              <PhoneShot shot={shot} first={first} />
            </button>
          ) : (
            <PhoneShot shot={shot} first={first} />
          )}
          {shot.title ? <p className="mt-3 text-center text-sm font-extrabold leading-6 text-gray-900">{shot.title}</p> : null}
          {shot.note ? <p className="text-center text-xs leading-6 text-gray-500">{shot.note}</p> : null}
        </li>
      ))}
    </ul>
  );
}
