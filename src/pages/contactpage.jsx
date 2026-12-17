
import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  MessageCircle
} from "lucide-react";

function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for contacting MediCare Connect!");
    setForm({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
  };

  return (
    <div className="bg-white min-h-screen text-gray-800">

      <section className="bg-red-50 px-6 py-20 text-center">
        <p className="text-red-600 font-semibold uppercase tracking-widest mb-3">
          Contact Us
        </p>

        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          We'd Love to
          <span className="text-red-600"> Hear From You.</span>
        </h1>

        <p className="max-w-2xl mx-auto text-gray-600 text-lg leading-relaxed">
          Have questions or need assistance? Get in touch with us.
          We're here to help you.
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20 grid lg:grid-cols-5 gap-12">

        <div className="lg:col-span-2">
          <p className="text-red-600 font-semibold mb-3">
            GET IN TOUCH
          </p>

          <h2 className="text-3xl font-bold text-gray-900 mb-5">
            Let's Connect Together
          </h2>

          <p className="text-gray-600 leading-relaxed mb-10">
            Your questions and feedback matter to us. Contact our team
            for information about MediCare Connect.
          </p>

          <div className="space-y-7">

            <div className="flex items-center gap-4">
              <div className="bg-red-50 p-4 rounded-xl">
                <Mail className="text-red-600" size={25} />
              </div>
              <div>
                <h3 className="font-bold">Email Us</h3>
                <p className="text-gray-500 text-sm">
                  support@medicareconnect.com
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-red-50 p-4 rounded-xl">
                <Phone className="text-red-600" size={25} />
              </div>
              <div>
                <h3 className="font-bold">Call Us</h3>
                <p className="text-gray-500 text-sm">
                  +91 XXXXX XXXXX
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-red-50 p-4 rounded-xl">
                <MapPin className="text-red-600" size={25} />
              </div>
              <div>
                <h3 className="font-bold">Our Location</h3>
                <p className="text-gray-500 text-sm">
                  Andhra Pradesh, India
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-red-50 p-4 rounded-xl">
                <Clock className="text-red-600" size={25} />
              </div>
              <div>
                <h3 className="font-bold">Working Hours</h3>
                <p className="text-gray-500 text-sm">
                  Monday - Saturday
                </p>
              </div>
            </div>

          </div>
        </div>

        <div className="lg:col-span-3 bg-white border border-gray-100 shadow-lg rounded-3xl p-7 md:p-10">

          <div className="flex items-center gap-3 mb-8">
            <div className="bg-red-50 p-3 rounded-xl">
              <MessageCircle className="text-red-600" size={25} />
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Send Us a Message
              </h2>
              <p className="text-gray-500 text-sm">
                Fill out the form below.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="block text-sm font-semibold mb-2">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
                className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Subject
              </label>
              <input
                type="text"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder="Enter subject"
                required
                className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Message
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                rows="5"
                required
                className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-4 rounded-xl flex items-center justify-center gap-2 transition duration-300"
            >
              Send Message
              <Send size={18} />
            </button>

          </form>
        </div>

      </section>

      <section className="bg-red-600 px-6 py-14 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">
          We're Here for You.
        </h2>

        <p className="text-red-100 max-w-2xl mx-auto">
          Your feedback helps us make MediCare Connect better for
          patients and families.
        </p>
      </section>

    </div>
  );
}

export default ContactPage;
