"use client"

import { useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight, Play } from "lucide-react"
import SectionHeading from "../ui/SectionHeading"

interface JewelryReview {
  id: number
  name: string
  location: string
  rating: number
  review: string
  media: {
    type: "image" | "video"
    url: string
    thumbnail?: string
  }
}

// NOTE: replace these with real customer reviews (with their permission) before going live.
const reviews: JewelryReview[] = [
  {
    id: 1,
    name: "Meera Reddy",
    location: "Bangalore",
    rating: 5,
    review:
      "Beautiful gold jewelry collection! The traditional designs with modern touch are perfect. Great customer service and authentic pieces.",
    media: { type: "image", url: "/images/jewelleryPosters/collection_img_1.png" },
  },
  {
    id: 2,
    name: "Kavya Singh",
    location: "Chennai",
    rating: 5,
    review: "Love my new mangalsutra from Jonah Jewels. Perfect for my wedding!",
    media: {
      type: "video",
      url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      thumbnail: "/images/jewelleryPosters/collection_img_2.png",
    },
  },
  {
    id: 3,
    name: "Priya Sharma",
    location: "Mumbai",
    rating: 5,
    review:
      "Exceptional craftsmanship and quality. The earrings are absolutely stunning and arrived beautifully packaged.",
    media: { type: "image", url: "/images/jewelleryPosters/collection_img_1.png" },
  },
  {
    id: 4,
    name: "Anjali Patel",
    location: "Delhi",
    rating: 5,
    review:
      "Best investment in jewelry! The designs are timeless and the quality is unmatched. Highly recommend!",
    media: {
      type: "video",
      url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      thumbnail: "/images/jewelleryPosters/collection_img_2.png",
    },
  },
  {
    id: 5,
    name: "Neha Gupta",
    location: "Pune",
    rating: 5,
    review:
      "The necklace is absolutely gorgeous! Perfect for both casual and formal occasions. Worth every penny!",
    media: { type: "image", url: "/images/jewelleryPosters/collection_img_3.png" },
  },
]

const StarRating = ({ rating }: { rating: number }) => (
  <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
    {[...Array(5)].map((_, i) => (
      <svg key={i} className={`w-4 h-4 ${i < rating ? "fill-gold-400" : "fill-gold-100"}`} viewBox="0 0 20 20" aria-hidden="true">
        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
      </svg>
    ))}
  </div>
)

const initials = (name: string) => name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()

const ReviewCard = ({ review, featured }: { review: JewelryReview; featured: boolean }) => {
  const thumb = review.media.type === "image" ? review.media.url : review.media.thumbnail
  return (
    <article
      className={`relative h-full rounded-3xl p-6 md:p-7 flex flex-col overflow-hidden transition-all duration-500 ${
        featured ? "bg-gradient-wine text-white shadow-[0_18px_40px_rgba(58,11,22,0.28)]" : "bg-white text-ink shadow-card border border-gold-100"
      }`}
    >
      {/* big quote mark */}
      <span
        aria-hidden="true"
        className={`absolute -top-4 right-4 font-besley text-[120px] leading-none select-none ${featured ? "text-gold-300/20" : "text-gold-200/60"}`}
      >
        &ldquo;
      </span>
      {featured && <div className="absolute -left-16 -bottom-16 w-48 h-48 mandala-bg opacity-10 pointer-events-none" />}

      <StarRating rating={review.rating} />

      <p className={`relative mt-4 font-besley text-base md:text-[17px] leading-relaxed flex-grow line-clamp-5 ${featured ? "text-white/90" : "text-ink/85"}`}>
        &ldquo;{review.review}&rdquo;
      </p>

      <div className={`relative mt-6 pt-5 flex items-center gap-3 border-t ${featured ? "border-white/15" : "border-gold-100"}`}>
        <span
          className={`w-11 h-11 shrink-0 rounded-full grid place-items-center font-besley font-semibold ${
            featured ? "bg-gold-300 text-wine" : "bg-gold-100 text-brand"
          }`}
        >
          {initials(review.name)}
        </span>
        <div className="min-w-0 flex-1">
          <h3 className={`font-semibold text-sm md:text-base truncate ${featured ? "!text-white" : "text-ink"}`}>{review.name}</h3>
          <p className={`text-xs ${featured ? "text-gold-200" : "text-muted-foreground"}`}>{review.location}</p>
        </div>
        {thumb && (
          <span className="relative w-12 h-12 shrink-0 rounded-xl overflow-hidden ring-2 ring-gold-300/60">
            <img src={thumb} alt="" className="w-full h-full object-cover" />
            {review.media.type === "video" && (
              <span className="absolute inset-0 grid place-items-center bg-black/30">
                <Play className="w-4 h-4 text-white fill-white" />
              </span>
            )}
          </span>
        )}
      </div>
    </article>
  )
}

const TestimonialCarousel = () => {
  const trackRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  // Track which card is in view (CSS scroll-snap does the sliding; works with touch swipe).
  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    const onScroll = () => {
      const card = el.querySelector<HTMLElement>("[data-card]")
      if (!card) return
      const step = card.offsetWidth + 16
      setActive(Math.min(reviews.length - 1, Math.round(el.scrollLeft / step)))
    }
    el.addEventListener("scroll", onScroll, { passive: true })
    return () => el.removeEventListener("scroll", onScroll)
  }, [])

  const scrollToIndex = (i: number) => {
    const el = trackRef.current
    const card = el?.querySelector<HTMLElement>("[data-card]")
    if (!el || !card) return
    const idx = (i + reviews.length) % reviews.length
    el.scrollTo({ left: idx * (card.offsetWidth + 16), behavior: "smooth" })
  }

  return (
    <section className="wrapper">
      <SectionHeading title="Customer Reviews" Subtitle="See what our customers love about our jewellery" size="sm" />

      <div className="relative">
        <div
          ref={trackRef}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 -mx-4 px-4 md:mx-0 md:px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {reviews.map((review, i) => (
            <div key={review.id} data-card className="snap-start shrink-0 w-[85%] 500:w-[70%] md:w-[calc((100%-32px)/3)]">
              <ReviewCard review={review} featured={i === active} />
            </div>
          ))}
        </div>

        <button
          onClick={() => scrollToIndex(active - 1)}
          className="hidden md:grid place-items-center absolute -left-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white text-brand shadow-card border border-gold-100 hover:bg-gold-50 transition"
          aria-label="Previous review"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={() => scrollToIndex(active + 1)}
          className="hidden md:grid place-items-center absolute -right-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white text-brand shadow-card border border-gold-100 hover:bg-gold-50 transition"
          aria-label="Next review"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <div className="flex justify-center gap-2 mt-4">
        {reviews.map((_, index) => (
          <button
            key={index}
            onClick={() => scrollToIndex(index)}
            aria-label={`Go to review ${index + 1}`}
            className={`h-2 rounded-full transition-all duration-300 ${index === active ? "bg-brand w-7" : "bg-gold-200 w-2 hover:bg-gold-300"}`}
          />
        ))}
      </div>
    </section>
  )
}

export default TestimonialCarousel
