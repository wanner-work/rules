export default interface PackageInfo {
  name: string
  description: string
  install: string
  configFilename: string
  config: string
  enforces: string[]
  npmUrl: string
  sourceUrl: string
}
