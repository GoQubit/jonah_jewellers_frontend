"use client"

import { useCallback, useEffect, useRef, useState } from "react"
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

const ReviewCard = ({ review, featured, instant }: { review: JewelryReview; featured: boolean; instant?: boolean }) => {
  const thumb = review.media.type === "image" ? review.media.url : review.media.thumbnail
  // `instant` turns animations off for the invisible loop jump, so nothing flickers.
  const ease = instant ? "" : "transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
  return (
    <article
      className={`relative h-full rounded-3xl p-6 md:p-7 flex flex-col overflow-hidden bg-white border border-gold-100 ${ease} ${
        featured ? "scale-100 shadow-[0_18px_36px_-14px_rgba(58,11,22,0.45)]" : "scale-[0.94] opacity-80 shadow-card"
      }`}
    >
      {/* wine layer fades in/out smoothly instead of switching colours at once */}
      <div className={`absolute inset-0 bg-gradient-wine ${ease} ${featured ? "opacity-100" : "opacity-0"}`} aria-hidden="true" />
      <div className={`absolute -left-16 -bottom-16 w-48 h-48 mandala-bg pointer-events-none ${ease} ${featured ? "opacity-10" : "opacity-0"}`} aria-hidden="true" />
      <span
        aria-hidden="true"
        className={`absolute -top-4 right-4 font-besley text-[120px] leading-none select-none ${ease} ${featured ? "text-gold-300/25" : "text-gold-200/60"}`}
      >
        &ldquo;
      </span>

      <div className="relative"><StarRating rating={review.rating} /></div>

      <p className={`relative mt-4 font-besley text-base md:text-[17px] leading-relaxed flex-grow line-clamp-5 ${ease} ${featured ? "text-white/90" : "text-ink/85"}`}>
        &ldquo;{review.review}&rdquo;
      </p>

      <div className={`relative mt-6 pt-5 flex items-center gap-3 border-t ${ease} ${featured ? "border-white/15" : "border-gold-100"}`}>
        <span
          className={`w-11 h-11 shrink-0 rounded-full grid place-items-center font-besley font-semibold ${ease} ${
            featured ? "bg-gold-300 text-wine" : "bg-gold-100 text-brand"
          }`}
        >
          {initials(review.name)}
        </span>
        <div className="min-w-0 flex-1">
          <h3 className={`font-semibold text-sm md:text-base truncate ${ease} ${featured ? "!text-white" : "text-ink"}`}>{review.name}</h3>
          <p className={`text-xs ${ease} ${featured ? "text-gold-200" : "text-muted-foreground"}`}>{review.location}</p>
        </div>
        {thumb && (
          <span className="relative w-12 h-12 shrink-0 rounded-xl overflow-hidden ring-2 ring-gold-300/60">
            <img src={thumb} alt="" className="w-full h-full object-cover" draggable={false} />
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

const GAP = 20
const AUTOPLAY_MS = 4500
const n = reviews.length
// Three copies of the list let the carousel loop forever: we always stay in the
// middle copy, and silently jump back after sliding into the first/last copy.
const loopItems = [...reviews, ...reviews, ...reviews]

const TestimonialCarousel = () => {
  const viewportRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(n) // first card of the middle copy
  const [animate, setAnimate] = useState(true)
  const [sizes, setSizes] = useState({ view: 0, card: 0 })
  const [drag, setDrag] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchX = useRef<number | null>(null)

  // Measure the viewport and card so the active card sits exactly in the centre.
  useEffect(() => {
    const measure = () => {
      if (viewportRef.current && cardRef.current) {
        setSizes({ view: viewportRef.current.offsetWidth, card: cardRef.current.offsetWidth })
      }
    }
    measure()
    const ro = new ResizeObserver(measure)
    if (viewportRef.current) ro.observe(viewportRef.current)
    return () => ro.disconnect()
  }, [])

  const go = useCallback((dir: number) => {
    setAnimate(true)
    setIndex((i) => i + dir)
  }, [])

  // Autoplay (pauses on hover / touch and when the tab is hidden).
  useEffect(() => {
    if (paused) return
    const t = setInterval(() => {
      if (document.visibilityState === "visible") go(1)
    }, AUTOPLAY_MS)
    return () => clearInterval(t)
  }, [paused, go])

  // After sliding into a copy, jump back to the middle copy without animation.
  const onTransitionEnd = (e: React.TransitionEvent) => {
    if (e.target !== e.currentTarget) return
    if (index >= 2 * n || index < n) {
      setAnimate(false)
      setIndex((i) => (i >= 2 * n ? i - n : i + n))
    }
  }
  useEffect(() => {
    if (!animate) {
      const id = requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)))
      return () => cancelAnimationFrame(id)
    }
  }, [animate])

  const step = sizes.card + GAP
  const offset = (sizes.view - sizes.card) / 2
  const x = sizes.card ? offset - index * step + drag : 0
  const activeDot = ((index % n) + n) % n

  const goToDot = (d: number) => {
    setAnimate(true)
    setIndex(n + d)
  }

  return (
    <section className="wrapper">
      <SectionHeading title="Customer Reviews" Subtitle="See what our customers love about our jewellery" size="sm" />

      <div
        className="relative"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* py/px padding keeps card shadows from being cut off */}
        <div ref={viewportRef} className="overflow-hidden -mx-4 md:mx-0 py-14 -my-14">
          <div
            className={`flex ${animate && drag === 0 ? "transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]" : ""}`}
            style={{ transform: `translate3d(${x}px,0,0)`, gap: GAP, visibility: sizes.card ? "visible" : "hidden" }}
            onTransitionEnd={onTransitionEnd}
            onTouchStart={(e) => {
              setPaused(true)
              touchX.current = e.touches[0].clientX
            }}
            onTouchMove={(e) => {
              if (touchX.current !== null) setDrag(e.touches[0].clientX - touchX.current)
            }}
            onTouchEnd={() => {
              const d = drag
              touchX.current = null
              setDrag(0)
              if (Math.abs(d) > 50) go(d < 0 ? 1 : -1)
              setPaused(false)
            }}
          >
            {loopItems.map((review, i) => (
              <div
                key={`${review.id}-${i}`}
                ref={i === 0 ? cardRef : undefined}
                className="shrink-0 w-[80%] 500:w-[62%] md:w-[calc((100%-40px)/3)] select-none"
              >
                <ReviewCard review={review} featured={i === index} instant={!animate} />
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={() => go(-1)}
          className="hidden md:grid place-items-center absolute -left-5 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white text-brand shadow-card border border-gold-100 hover:bg-gold-50 hover:scale-105 transition"
          aria-label="Previous review"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={() => go(1)}
          className="hidden md:grid place-items-center absolute -right-5 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white text-brand shadow-card border border-gold-100 hover:bg-gold-50 hover:scale-105 transition"
          aria-label="Next review"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <div className="relative flex justify-center gap-2 mt-8">
        {reviews.map((_, d) => (
          <button
            key={d}
            onClick={() => goToDot(d)}
            aria-label={`Go to review ${d + 1}`}
            className={`h-2 rounded-full transition-all duration-500 ${d === activeDot ? "bg-brand w-7" : "bg-gold-200 w-2 hover:bg-gold-300"}`}
          />
        ))}
      </div>
    </section>
  )
}

export default TestimonialCarousel
