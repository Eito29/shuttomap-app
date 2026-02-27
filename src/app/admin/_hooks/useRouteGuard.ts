import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { useSupabaseSession } from '@/hooks/useSupabaseSession'

export const useRouteGuard = () => {
  const router = useRouter()
  const { session, isLoading } = useSupabaseSession()

  useEffect(() => {
    if (isLoading) return // sessionの取得中は何もしない

    const fetcher = async () => {
      if (session === null) {
        router.replace('/login')
      }
    }

    fetcher()
  }, [router, isLoading, session])
}