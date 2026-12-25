'use client'

import { useEffect } from 'react'

// From January 9, 2027 (Eastern) the greeting is over: send visitors to the homepage instead
const RETIRE_FROM = Date.parse('2027-01-09T00:00:00-05:00')

export default function RetireAfterSeason() {
  useEffect(() => {
    if (Date.now() >= RETIRE_FROM) window.location.replace('/')
  }, [])
  return null
}
