import { useState, useEffect, useRef, type RefObject } from 'react'

export interface UseInViewOptions {
  threshold?: number | number[]
  triggerOnce?: boolean
  rootMargin?: string
}

export function useInView<T extends HTMLDivElement = HTMLDivElement>(
  options: UseInViewOptions = {}
): [RefObject<T>, boolean] {
  const { threshold = 0, triggerOnce = false, rootMargin = '0px' } = options
  const [inView, setInView] = useState(false)
  const ref = useRef<T>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          if (triggerOnce) {
            observer.disconnect()
          }
        } else if (!triggerOnce) {
          setInView(false)
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [threshold, triggerOnce, rootMargin])

  return [ref as RefObject<T>, inView]
}
