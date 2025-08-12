export default function HospitalPage() {
  return (
    <main className="max-w-4xl mx-auto py-12 px-4">
      <section className="bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-4xl font-bold text-green-600 mb-4 text-center">Beacon Hill Hospital</h1>
        <p className="text-gray-700 text-lg text-center mb-8">
          Our hospital is equipped with state-of-the-art facilities and a compassionate team of professionals.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-green-50 rounded-lg p-6 shadow text-center">
            <h2 className="text-xl font-semibold text-green-700 mb-2">Modern Facilities</h2>
            <p>Advanced diagnostic and treatment technology for the best patient outcomes.</p>
          </div>
          <div className="bg-green-50 rounded-lg p-6 shadow text-center">
            <h2 className="text-xl font-semibold text-green-700 mb-2">Expert Staff</h2>
            <p>Experienced doctors, nurses, and specialists dedicated to your care.</p>
          </div>
          <div className="bg-green-50 rounded-lg p-6 shadow text-center">
            <h2 className="text-xl font-semibold text-green-700 mb-2">Patient-Centered Care</h2>
            <p>We prioritize your comfort, safety, and well-being at every step.</p>
          </div>
        </div>
      </section>
    </main>
  );
}