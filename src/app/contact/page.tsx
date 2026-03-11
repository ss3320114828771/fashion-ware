export default function Contact() {
  return (
    <div className="min-h-screen pt-24 px-4 bg-gray-50">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 py-12">
        <div>
          <h1 className="text-5xl font-extrabold mb-4">Get in Touch</h1>
          <p className="text-gray-600 mb-8">Have questions about our products or your order? We're here to help.</p>
          
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-violet-100 rounded-full flex items-center justify-center text-violet-600">✉️</div>
              <div>
                <h4 className="font-semibold">Email</h4>
                <p className="text-gray-500">support@fashionware.com</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-violet-100 rounded-full flex items-center justify-center text-violet-600">📞</div>
              <div>
                <h4 className="font-semibold">Phone</h4>
                <p className="text-gray-500">+1 (555) 123-4567</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-xl">
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input type="text" className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-violet-500 outline-none transition-all" placeholder="Your name" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input type="email" className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-violet-500 outline-none transition-all" placeholder="you@example.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
              <textarea rows={4} className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-violet-500 outline-none transition-all resize-none" placeholder="How can we help?" />
            </div>
            <button className="w-full bg-black text-white py-3 rounded-xl font-semibold hover:bg-violet-700 transition-all hover:shadow-xl">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}