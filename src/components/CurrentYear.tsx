'use client'

import { useEffect, useState } from 'react'

// The pages are built ahead of time, so the year is fixed at build time.
// This updates it in the visitor's browser, so the footer never shows last year.
export default function CurrentYear({ initial }: { initial: number }) {
  const [year, setYear] = useState(initial)
  useEffect(() => setYear(new Date().getFullYear()), [])
  return <span suppressHydrationWarning>{year}</span>
}
