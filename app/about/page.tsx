export default function AboutPage() {
  return (
    <main className="max-w-4xl mx-auto py-12 px-4">
      <section className="bg-white rounded-xl shadow-lg p-8 mb-8">
        <h1 className="text-4xl font-bold text-green-600 mb-4 text-center">About Beacon Hill</h1>
        <p className="text-gray-700 text-lg text-center mb-6">
          Beacon Hill is dedicated to providing exceptional healthcare, wellness, and community services.
          Our mission is to empower individuals and families to live healthier, happier lives.
        </p>
        <div className="flex flex-col md:flex-row gap-8 justify-center">
          <div className="flex-1 bg-green-50 rounded-lg p-6 shadow">
            <h2 className="text-2xl font-semibold text-green-700 mb-2">Our Vision</h2>
            <p>
              To be a beacon of hope and health, inspiring positive change in our community through compassion and innovation.
            </p>
          </div>
          <div className="flex-1 bg-green-50 rounded-lg p-6 shadow">
            <h2 className="text-2xl font-semibold text-green-700 mb-2">Our Values</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>Compassionate Care</li>
              <li>Integrity & Trust</li>
              <li>Community Engagement</li>
              <li>Continuous Improvement</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}