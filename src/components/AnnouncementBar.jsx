import { Sparkles } from 'lucide-react'

const messages = [
  'Free delivery on orders over Rs 3,500',
  'Cash on Delivery available nationwide',
  '7-day easy returns & exchanges',
  'New drops every week — stay trendy',
]

export default function AnnouncementBar() {
  const track = [...messages, ...messages]
  return (
    <div className="overflow-hidden bg-ink-900 py-2 text-cream">
      <div className="marquee-track">
        {track.map((msg, i) => (
          <div key={i} className="flex shrink-0 items-center gap-2.5 px-6 text-xs font-semibold tracking-wide sm:text-sm">
            <Sparkles className="h-3.5 w-3.5 text-sunny-400" strokeWidth={2.5} />
            <span>{msg}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
