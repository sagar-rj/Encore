import { ArrowIcon } from '../../../components/shared/Icons'

type Props = {
  onExplore: () => void
}

export default function SiteFooter({ onExplore }: Props) {
  return (
    <>
      <section className="grid min-h-[310px] grid-cols-[58px_1fr] items-center gap-5 bg-ink px-[18px] py-10 text-white sm:flex sm:px-8 lg:px-[max(32px,calc((100%-1320px)/2))]">
        <div className="grid h-[58px] w-[58px] place-items-center border border-white/30 font-display text-[35px] italic text-lime sm:h-[84px] sm:w-[84px] sm:text-5xl">E.</div>
        <div>
          <div className="flex items-center gap-3 font-mono text-[10px] tracking-[.13em] text-[#b1b2aa]"><span className="h-px w-[23px] bg-current" />MAKE A NIGHT OF IT</div>
          <h2 className="mt-4 text-[42px] font-medium leading-[.98] tracking-[-.075em] sm:text-6xl">Life’s better<br />when it’s <em className="font-display font-normal tracking-[-.08em] text-lime">live.</em></h2>
        </div>
        <button className="group col-span-2 inline-flex min-h-12 w-full items-center justify-center gap-4 justify-self-start border border-lime bg-lime px-5 text-[13px] text-ink transition hover:-translate-y-px sm:ml-auto sm:w-auto" onClick={onExplore}>
          Find your next event <ArrowIcon />
        </button>
      </section>
      <footer className="mx-auto flex min-h-[83px] w-[calc(100%-36px)] max-w-[1320px] items-center justify-between gap-4 sm:w-[calc(100%-64px)]">
        <a className="inline-flex items-center gap-2 text-[17px] font-semibold tracking-[-.07em]" href="#home">
          <span className="grid h-[23px] w-[23px] place-items-center bg-ink font-display text-[15px] italic text-lime">E</span>
          <span>encore<span className="text-olive">.</span></span>
        </a>
        <span className="hidden font-mono text-[9px] tracking-[.09em] text-muted sm:inline">MAKE THE MOMENT COUNT.</span>
        <span className="font-mono text-[8px] tracking-[.09em] text-muted sm:text-[9px]">© 2026 ENCORE TICKETING</span>
      </footer>
    </>
  )
}
