import React from "react";

export default function ContactPage() {
  return (
    <main className="max-w-5xl mx-auto py-16 px-4">
      <section className="bg-white rounded-2xl shadow-2xl p-10 relative overflow-hidden">
        {/* Decorative background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-16 -left-16 w-72 h-72 bg-green-100 rounded-full blur-3xl opacity-40" />
          <div className="absolute -bottom-16 -right-16 w-72 h-72 bg-green-200 rounded-full blur-3xl opacity-30" />
        </div>
        <h1 className="text-5xl font-extrabold text-green-700 mb-4 text-center drop-shadow">
          Contact Us
        </h1>
        <p className="text-center text-gray-600 mb-12 text-lg">
          Have questions or need assistance? We’re here to help!
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 z-10 relative">
          {/* Email */}
          <div className="bg-green-50 rounded-xl shadow hover:shadow-xl transition-shadow p-8 text-center group cursor-pointer hover:bg-green-100">
            <div className="flex justify-center mb-3">
              <svg className="w-8 h-8 text-green-500 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path d="M21 8V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2m18 0v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8m18 0-9 6-9-6" />
              </svg>
            </div>
            <p className="text-lg font-semibold mb-1">Email</p>
            <a
              href="mailto:info@beaconhill.com"
              className="text-green-600 hover:underline hover:text-green-800 transition"
            >
              info@beaconhill.com
            </a>
          </div>
          {/* Phone */}
          <div className="bg-green-50 rounded-xl shadow hover:shadow-xl transition-shadow p-8 text-center group cursor-pointer hover:bg-green-100">
            <div className="flex justify-center mb-3">
              <svg className="w-8 h-8 text-green-500 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path d="M2 5.5A2.5 2.5 0 0 1 4.5 3h2A2.5 2.5 0 0 1 9 5.5v13A2.5 2.5 0 0 1 6.5 21h-2A2.5 2.5 0 0 1 2 18.5v-13zM22 16.5V7.5A2.5 2.5 0 0 0 19.5 5h-2A2.5 2.5 0 0 0 15 7.5v9A2.5 2.5 0 0 0 17.5 19h2A2.5 2.5 0 0 0 22 16.5z" />
              </svg>
            </div>
            <p className="text-lg font-semibold mb-1">Phone</p>
            <a
              href="tel:1234567890"
              className="text-green-600 hover:underline hover:text-green-800 transition"
            >
              (123) 456-7890
            </a>
          </div>
          {/* Address */}
          <div className="bg-green-50 rounded-xl shadow hover:shadow-xl transition-shadow p-8 text-center group cursor-pointer hover:bg-green-100">
            <div className="flex justify-center mb-3">
              <svg className="w-8 h-8 text-green-500 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path d="M12 21c-4.418 0-8-3.582-8-8 0-4.418 3.582-8 8-8s8 3.582 8 8c0 4.418-3.582 8-8 8zm0-11a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
              </svg>
            </div>
            <p className="text-lg font-semibold mb-1">Address</p>
            <p className="text-green-600">
              123 Beacon Hill Road
              <br />
              City, Country
            </p>
          </div>
        </div>
        {/* Map */}
        <div className="mb-12 rounded-2xl overflow-hidden shadow-lg border-2 border-green-100 hover:border-green-300 transition">
          <iframe
            title="Beacon Hill Location"
            src="https://www.openstreetmap.org/export/embed.html?bbox=-0.1357%2C51.4975%2C-0.1277%2C51.5015&amp;layer=mapnik"
            className="w-full h-64 md:h-80"
            loading="lazy"
            style={{ border: 0 }}
            allowFullScreen
          ></iframe>
        </div>
        {/* Contact Form */}
        <form className="max-w-2xl mx-auto bg-green-50 rounded-2xl p-8 shadow-lg space-y-6 z-10 relative">
          <h2 className="text-2xl font-bold text-green-700 mb-2 text-center">
            Send us a message
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
              required
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
              required
            />
          </div>
          <textarea
            placeholder="Your Message"
            rows={5}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
            required
          />
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-3 rounded-lg shadow-lg hover:scale-105 transition-all"
          >
            Send Message
          </button>
        </form>
        <p className="mt-12 text-center text-gray-500 text-sm z-10 relative">
          Our team typically responds within 24 hours.
        </p>
      </section>
    </main>
  );
}
