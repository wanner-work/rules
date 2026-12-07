import { defineConfig } from 'tsdown'

export default defineConfig({
  dts: {
    generator: 'tsrs'
  },
  deps: {
    neverBundle: true
  },
  exports: true
})
