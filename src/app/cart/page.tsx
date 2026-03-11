export default function Cart() {
  return (
    <div className="min-h-screen pt-24 max-w-4xl mx-auto px-4">
      <h1 className="text-4xl font-bold mb-8">Your Cart</h1>
      <div className="bg-white p-8 rounded-2xl shadow-xl">
        <div className="text-center py-12 text-gray-500">
          <svg className="w-24 h-24 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
          <p className="text-xl font-semibold mb-2">Your cart is empty</p>
          <p className="mb-6">Looks like you haven't added anything yet.</p>
          <a href="/products" className="px-6 py-3 bg-violet-600 text-white rounded-full font-semibold hover:bg-violet-700 transition-colors">Start Shopping</a>
        </div>
      </div>
    </div>
  );
}