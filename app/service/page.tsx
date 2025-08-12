export default function ServicePage() {
  return (
    <main className="max-w-4xl mx-auto py-12 px-4">
      <section className="bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-4xl font-bold text-green-600 mb-4 text-center">Our Services</h1>
        <p className="text-gray-700 text-lg text-center mb-8">
          We offer a wide range of services to support your health and well-being.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-green-50 rounded-lg p-6 shadow">
            <h2 className="text-xl font-semibold text-green-700 mb-2">Primary Healthcare</h2>
            <p>Comprehensive medical care for all ages, including preventive checkups and chronic disease management.</p>
          </div>
          <div className="bg-green-50 rounded-lg p-6 shadow">
            <h2 className="text-xl font-semibold text-green-700 mb-2">Wellness Programs</h2>
            <p>Fitness, nutrition, and mental health programs designed to help you achieve your best self.</p>
          </div>
          <div className="bg-green-50 rounded-lg p-6 shadow">
            <h2 className="text-xl font-semibold text-green-700 mb-2">Community Outreach</h2>
            <p>Health education, screenings, and support groups to empower our community.</p>
          </div>
          <div className="bg-green-50 rounded-lg p-6 shadow">
            <h2 className="text-xl font-semibold text-green-700 mb-2">Emergency Services</h2>
            <p>24/7 emergency care with a dedicated team ready to assist in urgent situations.</p>
          </div>
        </div>
      </section>
    </main>
  );
}