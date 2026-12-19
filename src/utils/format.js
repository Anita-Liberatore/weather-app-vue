export const PLACEHOLDER = '—'

export const isMissing = (value) => value == null || Number.isNaN(value)

export const roundToInteger = (value) => Math.round(value) || 0

export const roundTo = (value, digits) => Number(value.toFixed(digits))

export const formatPercent = (value) => (isMissing(value) ? PLACEHOLDER : `${roundToInteger(value)}%`)

export const joinParts = (...parts) => parts.filter(Boolean).join(', ')
