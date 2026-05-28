import { useState } from "react";
import Head from "next/head";
import { PRODUCT, SIZES } from "../lib/inventory";

export default function Home() {
  const [selectedSize, setSelectedSize] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [imageIndex, setImageIndex] = useState(0);

  const images = PRODUCT.images ?? [];
  const prevImage = () =>
    setImageIndex((i) => (i - 1 + images.length) % images.length);
  const nextImage = () => setImageIndex((i) => (i + 1) % images.length);

  const selectedSizeData = SIZES.find((s) => s.value === selectedSize);
  const outOfStock = selectedSizeData ? selectedSizeData.stock === 0 : false;

  async function handleCheckout() {
    if (!selectedSize) {
      setError("Please select a size.");
      return;
    }
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ size: selectedSize }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        setLoading(false);
        return;
      }

      window.location.href = data.url;
    } catch (err) {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <>
      <Head>
        <title>GarageFonts Merch</title>
        <meta name="description" content={PRODUCT.description} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:ital,wght@0,300;0,400;0,500;0,600;1,400&display=swap"
          rel="stylesheet"
        />
      </Head>

      <div className="min-h-screen bg-stone-50 font-mono flex flex-col">
        {/* Header */}

        <header className="border-b border-stone-200 bg-white">
          <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
            <span className="text-lg font-semibold tracking-tight text-stone-900 font-mono">
              GarageFonts Shop
            </span>
          </div>
        </header>

        {/* Product */}
        <main className="max-w-5xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            {/* Carousel */}
            <div className="flex flex-col gap-3">
              <div className="relative aspect-square bg-stone-100 rounded-2xl overflow-hidden flex items-center justify-center">
                <img
                  key={imageIndex}
                  src={images[imageIndex]}
                  alt={`${PRODUCT.name} ${imageIndex + 1}`}
                  className="w-full h-full object-cover"
                />
                {images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 hover:bg-white flex items-center justify-center shadow transition-all"
                      aria-label="Previous image"
                    >
                      <svg
                        className="w-4 h-4 text-stone-700"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 19l-7-7 7-7"
                        />
                      </svg>
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 hover:bg-white flex items-center justify-center shadow transition-all"
                      aria-label="Next image"
                    >
                      <svg
                        className="w-4 h-4 text-stone-700"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </button>
                  </>
                )}
              </div>
              {images.length > 1 && (
                <div className="flex justify-center gap-1.5">
                  {images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setImageIndex(i)}
                      className={`w-1.5 h-1.5 rounded-full transition-all ${i === imageIndex ? "bg-stone-700 w-3" : "bg-stone-300"}`}
                      aria-label={`Go to image ${i + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Details */}
            <div className="flex flex-col gap-6 font-mono">
              <div>
                <h1 className="text-3xl font-semibold text-stone-900 mb-2 tracking-tight font-mono">
                  {PRODUCT.name}
                </h1>
                <p className="text-2xl text-stone-700 font-medium font-mono">
                  ${PRODUCT.price.toFixed(2)}
                </p>
              </div>

              <p className="text-stone-600 leading-relaxed text-sm font-mono">
                {PRODUCT.description}
              </p>

              {/* Size selector */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium text-stone-700 uppercase tracking-widest font-mono">
                    Size
                  </span>
                  {selectedSizeData && (
                    <span className="text-xs text-stone-400 font-mono">
                      {selectedSizeData.stock === 1
                        ? "only 1 left!"
                        : `${selectedSizeData.stock} in stock`}
                    </span>
                  )}
                </div>
                <div className="flex gap-2 flex-wrap">
                  {SIZES.map((size) => {
                    const isSelected = selectedSize === size.value;
                    const isOOS = size.stock === 0;

                    return (
                      <button
                        key={size.value}
                        onClick={() => {
                          if (!isOOS) {
                            setSelectedSize(size.value);
                            setError("");
                          }
                        }}
                        disabled={isOOS}
                        className={[
                          "w-14 h-12 rounded-lg border text-xs font-medium transition-all font-mono tracking-wider",
                          isOOS
                            ? "border-stone-200 text-stone-300 cursor-not-allowed line-through"
                            : isSelected
                              ? "border-stone-900 bg-stone-900 text-white shadow-md"
                              : "border-stone-300 text-stone-700 hover:border-stone-600 hover:bg-stone-50",
                        ].join(" ")}
                      >
                        {size.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Error */}
              {error && (
                <p className="text-red-500 text-xs font-mono">{error}</p>
              )}

              {/* CTA */}
              <button
                onClick={handleCheckout}
                disabled={loading || outOfStock}
                className={[
                  "w-full py-4 rounded-xl text-sm font-semibold transition-all font-mono tracking-wider uppercase",
                  outOfStock
                    ? "bg-stone-200 text-stone-400 cursor-not-allowed"
                    : loading
                      ? "bg-stone-700 text-white cursor-wait opacity-75"
                      : "bg-stone-900 text-white hover:bg-stone-700 active:scale-[0.98] shadow-md hover:shadow-lg",
                ].join(" ")}
              >
                {outOfStock
                  ? "Out of Stock"
                  : loading
                    ? "Redirecting…"
                    : "Buy Now"}
              </button>

              <p className="text-xs text-stone-400 text-center font-mono">
                Secure checkout via Stripe. Shipping collected at checkout.
              </p>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-stone-200 bg-white mt-auto">
          <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col items-center gap-3 text-stone-400 text-xs font-mono">
            <div className="flex items-center gap-4">
              <a
                href="https://garageFonts.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-stone-700 transition-colors"
              >
                GarageFonts.com
              </a>
              <span>·</span>
              <a
                href="mailto:hello@garageFonts.com"
                className="hover:text-stone-700 transition-colors"
              >
                hello@garageFonts.com
              </a>
            </div>
            <p>
              © {new Date().getFullYear()} GarageFonts. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}
