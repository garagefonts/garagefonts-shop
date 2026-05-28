import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import Head from 'next/head'
import Link from 'next/link'

export default function Success() {
  const router = useRouter()
  const { session_id } = router.query
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!session_id) return

    fetch(`/api/order?session_id=${session_id}`)
      .then(r => r.json())
      .then(data => {
        setOrder(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [session_id])

  return (
    <>
      <Head>
        <title>Order Confirmed — The Shop</title>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:ital,wght@0,300;0,400;0,500;0,600;1,400&display=swap"
          rel="stylesheet"
        />
      </Head>

      <div className="min-h-screen bg-stone-50 flex flex-col items-center justify-center px-6 font-mono">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-sm border border-stone-100 p-10 text-center">

          {/* Check icon */}
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <h1 className="text-2xl font-semibold text-stone-900 mb-2 font-mono tracking-tight">
            Order Confirmed!
          </h1>
          <p className="text-stone-500 mb-6 text-sm font-mono">
            Thanks for your purchase. You'll receive a confirmation email shortly.
          </p>

          {!loading && order && (
            <div className="bg-stone-50 rounded-xl p-4 text-left text-xs mb-6 space-y-2 font-mono">
              {order.email && (
                <div className="flex justify-between gap-4">
                  <span className="text-stone-500">email</span>
                  <span className="text-stone-800 font-medium">{order.email}</span>
                </div>
              )}
              {order.size && (
                <div className="flex justify-between gap-4">
                  <span className="text-stone-500">size</span>
                  <span className="text-stone-800 font-medium">{order.size}</span>
                </div>
              )}
              {order.shipping && (
                <div className="flex justify-between gap-4">
                  <span className="text-stone-500 shrink-0">ship to</span>
                  <span className="text-stone-800 font-medium text-right">{order.shipping}</span>
                </div>
              )}
            </div>
          )}

          <Link
            href="/"
            className="inline-block w-full py-3 rounded-xl bg-stone-900 text-white text-sm font-medium font-mono hover:bg-stone-700 transition-colors tracking-wider uppercase"
          >
            Back to Shop
          </Link>
        </div>
      </div>
    </>
  )
}
