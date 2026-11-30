import { useEffect, useRef, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { scrollToTarget } from '../lib/motion'

/** Floating back-to-top button whose ring fills as you scroll down the page. */
export default function BackToTop() {
  const [show, setShow] = useState(false)
  const ringRef = useRef(null)

  useEffect(() => {
    let raf = 0
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? window.scrollY / max : 0
      setShow(window.scrollY > window.innerHeight * 0.9)
      if (ringRef.current) ringRef.current.style.strokeDashoffset = String(100 - p * 100)
    }
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <a
      href="#top"
      className={`totop ${show ? 'is-shown' : ''}`}
      aria-label="Back to top"
      tabIndex={show ? 0 : -1}
      onClick={(e) => {
        e.preventDefault()
        scrollToTarget('#top')
      }}
    >
      <svg className="totop__ring" viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="21" />
        <circle ref={ringRef} className="totop__fill" cx="24" cy="24" r="21" pathLength="100" />
      </svg>
      <ArrowUp size={18} strokeWidth={2} aria-hidden="true" />
    </a>
  )
}
