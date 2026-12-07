import type UserProfile from './UserProfile'

export default interface UserPreview extends Pick<UserProfile, 'id'> {
  avatar: string
}
