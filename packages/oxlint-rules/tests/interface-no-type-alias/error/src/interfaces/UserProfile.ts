type Role = 'admin' | 'member'

export default interface UserProfile {
  id: string
  role: Role
}
