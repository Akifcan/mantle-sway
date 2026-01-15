import { create } from 'zustand'
import { UserProps } from '../types/user'

type Store = {
  user?: UserProps
  chain?: string,
  setUser: (user?: UserProps) => void
  setChain: (chain: string) => void
  logout: () => void
}

const useUserStore = create<Store>()((set) => ({
  user: undefined,
  setUser: (user?: UserProps) => set(() => ({ user })),
  setChain: (chain: string) => set(() => ({ chain })),
  logout: () => set(() => ({ user: undefined, chain: undefined })),
}))

export default useUserStore