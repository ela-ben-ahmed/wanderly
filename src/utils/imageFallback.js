import placeholder from '@/assets/images/placeholder.svg'

// If a remote image fails to load (no internet), show the local placeholder instead.
export function imageFallback(event) {
  const img = event.target
  if (img.src !== placeholder) {
    img.src = placeholder
  }
}
