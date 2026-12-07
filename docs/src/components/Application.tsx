import { Outlet, useLocation } from '@tanstack/react-router'
import Toast from '@/components/feedback/Toast'
import Footer from '@/components/layout/Footer'
import Header from '@/components/layout/Header'

export default function Application() {
  const pathname = useLocation({ select: (location) => location.pathname })

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-foreground focus:px-3 focus:py-2 focus:text-sm focus:text-background"
      >
        Skip to content
      </a>
      <Header pathname={pathname} />
      <main id="content" className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <Toast />
    </div>
  )
}
