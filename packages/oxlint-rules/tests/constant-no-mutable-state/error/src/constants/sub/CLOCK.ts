let current = 0

const CLOCK = {
  get now() {
    return current
  },
  set now(value: number) {
    current = value
  }
}

export default CLOCK
