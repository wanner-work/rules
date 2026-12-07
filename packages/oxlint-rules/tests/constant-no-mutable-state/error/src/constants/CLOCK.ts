const CLOCK = {
  now: 0,
  listeners: new Set<() => void>()
}

CLOCK.now = Date.now()

export default CLOCK
