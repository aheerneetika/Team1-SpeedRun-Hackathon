export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center h-screen px-6">

        <h1 className="text-6xl font-extrabold bg-gradient-to-r from-red-500 to-orange-400 text-transparent bg-clip-text">
          Confidential Marketplace
        </h1>

        <p className="mt-6 text-xl text-gray-400 max-w-2xl">
          Buy and sell products with complete privacy using Avalanche eERC.
          Keep prices confidential while ensuring secure blockchain transactions.
        </p>

        <div className="mt-10 flex gap-4">

          <button className="bg-red-600 hover:bg-red-700 px-8 py-3 rounded-xl font-semibold transition">
            Connect Wallet
          </button>

          <button className="border border-gray-500 hover:bg-gray-800 px-8 py-3 rounded-xl transition">
            Explore Marketplace
          </button>

        </div>

      </section>

      {/* Features */}

      <section className="py-20 px-10">

        <h2 className="text-4xl font-bold text-center mb-16">
          Why Confidential Marketplace?
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800">

            <div className="text-5xl mb-4">🔒</div>

            <h3 className="text-2xl font-semibold mb-4">
              Private Pricing
            </h3>

            <p className="text-gray-400">
              Keep negotiated prices confidential using Avalanche eERC.
            </p>

          </div>

          <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800">

            <div className="text-5xl mb-4">⚡</div>

            <h3 className="text-2xl font-semibold mb-4">
              Fast Transactions
            </h3>

            <p className="text-gray-400">
              Built on Avalanche for lightning-fast confirmations.
            </p>

          </div>

          <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800">

            <div className="text-5xl mb-4">🛡️</div>

            <h3 className="text-2xl font-semibold mb-4">
              Secure Payments
            </h3>

            <p className="text-gray-400">
              Blockchain-powered trust with encrypted payment information.
            </p>

          </div>

        </div>

      </section>

      {/* Product Preview */}

      <section className="py-20 px-10">

        <h2 className="text-4xl font-bold text-center mb-16">
          Featured Products
        </h2>

        <div className="max-w-md mx-auto bg-gray-900 rounded-2xl overflow-hidden border border-gray-800">

          <img
            src="https://images.unsplash.com/photo-1517336714739-489689fd1ca8?w=800"
            alt="Laptop"
            className="w-full h-64 object-cover"
          />

          <div className="p-6">

            <h3 className="text-2xl font-bold">
              Gaming Laptop
            </h3>

            <p className="text-gray-400 mt-2">
              High-performance laptop with confidential pricing.
            </p>

            <div className="mt-6">

              <span className="bg-red-600 px-4 py-2 rounded-lg">
                Price Hidden 🔒
              </span>

            </div>

            <button className="w-full mt-8 bg-red-600 hover:bg-red-700 py-3 rounded-xl">
              View Product
            </button>

          </div>

        </div>

      </section>

      {/* Workflow */}

      <section className="py-20 px-10">

        <h2 className="text-4xl font-bold text-center mb-16">
          How It Works
        </h2>

        <div className="grid md:grid-cols-5 gap-8 text-center">

          <div>
            <div className="text-5xl">👛</div>
            <p className="mt-4">Connect Wallet</p>
          </div>

          <div>
            <div className="text-5xl">🛍️</div>
            <p className="mt-4">Browse Products</p>
          </div>

          <div>
            <div className="text-5xl">💬</div>
            <p className="mt-4">Private Offer</p>
          </div>

          <div>
            <div className="text-5xl">✅</div>
            <p className="mt-4">Seller Accepts</p>
          </div>

          <div>
            <div className="text-5xl">🔐</div>
            <p className="mt-4">Private Payment</p>
          </div>

        </div>

      </section>

    </main>
  );
}