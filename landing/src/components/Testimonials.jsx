export default function Benefits() {
  return (
    <section className="bg-gradient-to-b from-gray-900 to-black py-20 px-6">
      <div className="max-w-7xl mx-auto text-center space-y-8">
        <h3 className="text-3xl font-bold">Who is Snaarp for?</h3>
        <p className="text-gray-400">SMBs, Enterprises, Professionals & IT Admins</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10">
          <div className="p-6 bg-gray-800 rounded-lg">✔ SMBs</div>
          <div className="p-6 bg-gray-800 rounded-lg">✔ Enterprises</div>
          <div className="p-6 bg-gray-800 rounded-lg">✔ Professionals</div>
          <div className="p-6 bg-gray-800 rounded-lg">✔ IT Admins</div>
        </div>
      </div>
    </section>
  );
}
