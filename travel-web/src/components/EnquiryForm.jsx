import { useState } from "react";

function EnquiryForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    destination: "",
    dates: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `Hello Pilhaboa Travel 👋
Name: ${form.name}
Phone: ${form.phone}
Destination: ${form.destination}
Travel Dates: ${form.dates}`;

    const whatsappUrl = `https://wa.me/916386904097?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, "_blank");
  };

  return (
    <section id="enquiry" className="px-6 py-16 bg-blue-50">
      <h2 className="text-3xl font-bold text-center mb-8">
        Plan Your Trip
      </h2>

      <form
        onSubmit={handleSubmit}
        className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow space-y-4"
      >
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          required
          className="w-full border p-3 rounded"
        />

        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
          required
          className="w-full border p-3 rounded"
        />

        <input
          type="text"
          name="destination"
          placeholder="Destination"
          value={form.destination}
          onChange={handleChange}
          required
          className="w-full border p-3 rounded"
        />

        <input
          type="text"
          name="dates"
          placeholder="Travel Dates"
          value={form.dates}
          onChange={handleChange}
          className="w-full border p-3 rounded"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700"
        >
          Enquire on WhatsApp
        </button>
      </form>
    </section>
  );
}

export default EnquiryForm;
