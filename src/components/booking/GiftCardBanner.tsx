import logoWhite from '@/assets/brand-kit/logo-white.png'
import { GIFT_CARD_URL } from '@/data/promos'

/** Gift card banner on the booking page, between the services and Micah's recent work. Opens Square's gift card page. */
export default function GiftCardBanner() {
  return (
    <section aria-labelledby="gift-card-heading" className="bg-[#e4d8ca] text-[#3d3530]">
      <div className="max-w-[1140px] mx-auto px-4 md:px-12 py-9 md:py-14 flex flex-col md:flex-row md:items-center gap-8 md:gap-16">
        <div
          aria-hidden="true"
          className="shrink-0 w-full max-w-[300px] md:w-[340px] md:max-w-none self-center aspect-[1.586] rounded-[14px] bg-brand text-white flex flex-col justify-between p-6 shadow-[0_14px_30px_rgba(61,53,48,.22)]"
        >
          <img src={logoWhite} alt="" className="h-[52px] w-auto self-start -ml-1.5" />
          <span className="display-serif text-2xl leading-[1.1]">Gift card</span>
        </div>

        <div>
          <h2 id="gift-card-heading" className="display-serif !font-semibold text-[clamp(28px,2.8vw,38px)] leading-[1.1]">
            Give the gift of great brows
          </h2>
          <p className="text-[15px] leading-[1.6] text-[#5c5049] mt-2">
            Send an MJP Beauty gift card for any in-studio service.
          </p>
          <a
            href={GIFT_CARD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full md:w-auto items-center justify-center min-h-[52px] px-[30px] mt-[22px] rounded-full bg-[#3d3530] text-white text-[15px] font-medium whitespace-nowrap transition-opacity duration-200 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3d3530]"
          >
            Buy a gift card
          </a>
        </div>
      </div>
    </section>
  )
}
