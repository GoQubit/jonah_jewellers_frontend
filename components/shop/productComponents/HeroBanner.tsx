export default function HeroBanner() {
  return (
    // Spacing lives on the outer div: the global .wrapper class resets margins.
    <div className="pt-4 md:pt-6">
      <div className="wrapper">
        <div className="relative overflow-hidden rounded-3xl shadow-card ring-1 ring-gold-100">
          <img src="/images/bannerImgs/shop_page_banner_mobile.png" alt="Shop jewellery" className="block md:hidden w-full" />
          <img src="/images/bannerImgs/shop_page_banner.png" alt="Shop jewellery" className="hidden md:block w-full" />
        </div>
      </div>
    </div>
  )
}
