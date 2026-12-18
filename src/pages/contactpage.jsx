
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
    <div className="bg-white min-h-screen text-gray-800 w-full overflow-hidden">

      <section className="bg-red-50 px-4 sm:px-6 py-14 sm:py-20 text-center">
        <p className="text-red-600 font-semibold uppercase tracking-widest mb-3 text-xs sm:text-sm">
          Contact Us
        </p>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-5 sm:mb-6 leading-tight">
          We'd Love to
          <span className="text-red-600"> Hear From You.</span>
        </h1>

        <p className="max-w-2xl mx-auto text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed">
          Have questions or need assistance? Get in touch with us.
          We're here to help you.
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-20 grid grid-cols-1 lg:grid-cols-5 gap-9 sm:gap-12">

        <div className="lg:col-span-2">

          <p className="text-red-600 font-semibold mb-3 text-sm">
            GET IN TOUCH
          </p>

          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-5">
            Let's Connect Together
          </h2>

          <p className="text-gray-600 leading-relaxed mb-8 sm:mb-10 text-sm sm:text-base">
            Your questions and feedback matter to us. Contact our team
            for information about MediCare Connect.
          </p>

          <div className="space-y-5 sm:space-y-7">

            <div className="flex items-center gap-3 sm:gap-4 min-w-0">
              <div className="bg-red-50 p-3 sm:p-4 rounded-xl shrink-0">
                <Mail className="text-red-600" size={25} />
              </div>
              <div className="min-w-0">
                <h3 className="font-bold">Email Us</h3>
                <p className="text-gray-500 text-xs sm:text-sm break-all">
                  support@medicareconnect.com
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:gap-4">
              <div className="bg-red-50 p-3 sm:p-4 rounded-xl shrink-0">
                <Phone className="text-red-600" size={25} />
              </div>
              <div>
                <h3 className="font-bold">Call Us</h3>
                <p className="text-gray-500 text-xs sm:text-sm">
                  +91 XXXXX XXXXX
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:gap-4">
              <div className="bg-red-50 p-3 sm:p-4 rounded-xl shrink-0">
                <MapPin className="text-red-600" size={25} />
              </div>
              <div>
                <h3 className="font-bold">Our Location</h3>
                <p className="text-gray-500 text-xs sm:text-sm">
                  Andhra Pradesh, India
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:gap-4">
              <div className="bg-red-50 p-3 sm:p-4 rounded-xl shrink-0">
                <Clock className="text-red-600" size={25} />
              </div>
              <div>
                <h3 className="font-bold">Working Hours</h3>
                <p className="text-gray-500 text-xs sm:text-sm">
                  Monday - Saturday
                </p>
              </div>
            </div>

          </div>
        </div>

        <div className="lg:col-span-3 bg-white border border-gray-100 shadow-lg rounded-2xl sm:rounded-3xl p-5 sm:p-7 lg:p-10">

          <div className="flex items-center gap-3 mb-6 sm:mb-8">
            <div className="bg-red-50 p-3 rounded-xl shrink-0">
              <MessageCircle className="text-red-600" size={25} />
            </div>

            <div className="min-w-0">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                Send Us a Message
              </h2>
              <p className="text-gray-500 text-xs sm:text-sm">
                Fill out the form below.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">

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
                className="w-full min-w-0 border border-gray-200 rounded-xl px-3 sm:px-4 py-3 text-sm sm:text-base outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100"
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
                className="w-full min-w-0 border border-gray-200 rounded-xl px-3 sm:px-4 py-3 text-sm sm:text-base outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100"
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
                className="w-full min-w-0 border border-gray-200 rounded-xl px-3 sm:px-4 py-3 text-sm sm:text-base outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100"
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
                className="w-full min-w-0 border border-gray-200 rounded-xl px-3 sm:px-4 py-3 text-sm sm:text-base outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full cursor-pointer bg-red-600 hover:bg-red-700 text-white font-semibold py-3 sm:py-4 rounded-xl flex items-center justify-center gap-2 transition duration-300"
            >
              Send Message
              <Send size={18} />
            </button>

          </form>
        </div>

      </section>

      <section className="bg-red-600 px-4 sm:px-6 py-10 sm:py-14 text-center text-white">
        <h2 className="text-2xl sm:text-3xl font-bold mb-4">
          We're Here for You.
        </h2>

        <p className="text-red-100 max-w-2xl mx-auto text-sm sm:text-base">
          Your feedback helps us make MediCare Connect better for
          patients and families.
        </p>
      </section>

    </div>
  );
}

export default ContactPage;
