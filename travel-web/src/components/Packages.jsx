const packages = [
  {
    id: 1,
    title: "Goa Getaway",
    duration: "4 Nights / 5 Days",
    price: "₹18,999",
    description: "Beaches, nightlife & relaxation",
  },
  {
    id: 2,
    title: "Manali Escape",
    duration: "5 Nights / 6 Days",
    price: "₹22,499",
    description: "Mountains, snow & adventure",
  },
  {
    id: 3,
    title: "Dubai Delight",
    duration: "5 Nights / 6 Days",
    price: "₹65,999",
    description: "Luxury, desert safari & city tour",
  },
];

function Packages() {
  return (
    <section className="px-6 py-16 bg-white">
      <h2 className="text-3xl font-bold text-center mb-10">
        Popular Packages
      </h2>

      <div className="grid gap-8 md:grid-cols-3">
        {packages.map((pkg) => (
          <div
            key={pkg.id}
            className="border rounded-xl p-6 shadow hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold mb-2">
              {pkg.title}
            </h3>

            <p className="text-sm text-gray-500 mb-2">
              {pkg.duration}
            </p>

            <p className="text-gray-600 mb-4">
              {pkg.description}
            </p>

            <div className="flex justify-between items-center">
              <span className="text-blue-600 font-bold">
                {pkg.price}
              </span>

              <button
  onClick={() =>
    document
      .getElementById("enquiry")
      ?.scrollIntoView({ behavior: "smooth" })
  }
  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
>
  Enquire
</button>

            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Packages;
