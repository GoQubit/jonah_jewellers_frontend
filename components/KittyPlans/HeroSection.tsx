import Image from "next/image"
import { FaGem, FaRing } from "react-icons/fa"

export default function HeroSection() {
  return (
    <section className="relative px-6 py-16 bg-gradient-to-br from-cream to-cream-dark">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-6 md:gap-12">
          {/* Jewelry Images */}
          <div className=" relative ">
            <Image src={'/images/bannerImgs/kitty-banner-img.png'}
              alt='kitty-plan-img'
              width={300}
              height={300}
              className="object-cover w-[150px] md:w-[300px] md:h-[300px]"
            />
          </div>

          {/* Content */}
          <div className=" text-center lg:text-left">
            <h1 className="text-2xl lg:text-4xl text-wine mb-2 font-semibold">JONAH Kitty</h1>
            <h2 className="text-2xl lg:text-4xl text-wine mb-8 font-besley font-semibold">Investment Plan</h2>

            <div className="inline-block text-start">
              <div className="flex divide-x divide-black  border-b pb-1 mb-2 border-black">
                <div className="text-6xl font-medium font-besley text-ink mb-2 pr-2 ">11+1</div>
                <div className="text-lg text-muted-foreground mb-4 pl-2">
                  Monthly
                  <br />
                  Installment
                  <br />
                  Plan
                </div>
              </div>
              <div className="text-sm text-muted-foreground">
                Pay 11 Installments and enjoy
                <br />
                100% savings on the 12th month
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
