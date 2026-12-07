import type UserProfile from '../interfaces/UserProfile'

type UserPreview = Pick<UserProfile, 'id'> & { avatar: string }

export type { UserPreview as default }
