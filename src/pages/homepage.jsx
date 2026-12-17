
import { Link } from "react-router-dom";
import { Bell, Users, Pill, ShieldCheck, ArrowRight } from "lucide-react";
import Banner from "../assets/Banner.png";

function HomePage() {
  return (
    <div className="bg-white">

    
      <section className="max-w-7xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center gap-12">

        <div className="flex-1">
          <p className="text-red-600 font-semibold mb-4">
            SMART HEALTHCARE PLATFORM
          </p>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Never Miss Your
            <span className="text-red-600"> Medication </span>
            Again!
          </h1>

          <p className="text-gray-600 mt-6 leading-7">
            Medicare Connect helps patients manage their medicines
            with smart reminders and allows family members to monitor
            medication schedules easily.
          </p>

          <div className="flex gap-4 mt-8">
            <Link
              to="/login"
              className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700"
            >
              Get Started
            </Link>

            <Link
              to="/about"
              className="border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-100"
            >
              Learn More
            </Link>
          </div>
        </div>

        <div className="flex-1">
          <img
            src={Banner}
            alt="Medication Reminder and Family Care"
            className="w-full rounded-2xl shadow-lg"
          />
        </div>

      </section>

     
      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">
              What We Offer
            </h2>

            <p className="text-gray-600 mt-3">
              Making medication management simple and reliable.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            <div className="bg-white p-7 rounded-xl shadow-sm">
              <Bell size={35} className="text-red-600" />

              <h3 className="font-semibold text-lg mt-5">
                Medicine Reminders
              </h3>

              <p className="text-gray-600 text-sm mt-3">
                Get timely reminders for your daily medicines.
              </p>
            </div>

            <div className="bg-white p-7 rounded-xl shadow-sm">
              <Users size={35} className="text-red-600" />

              <h3 className="font-semibold text-lg mt-5">
                Family Monitoring
              </h3>

              <p className="text-gray-600 text-sm mt-3">
                Allow family members to monitor patient medication schedules.
              </p>
            </div>

            <div className="bg-white p-7 rounded-xl shadow-sm">
              <Pill size={35} className="text-red-600" />

              <h3 className="font-semibold text-lg mt-5">
                Medicine Tracking
              </h3>

              <p className="text-gray-600 text-sm mt-3">
                Keep track of medicine quantities and stock levels.
              </p>
            </div>

            <div className="bg-white p-7 rounded-xl shadow-sm">
              <ShieldCheck size={35} className="text-red-600" />

              <h3 className="font-semibold text-lg mt-5">
                Better Care
              </h3>

              <p className="text-gray-600 text-sm mt-3">
                Support patients with simple and easy medication management.
              </p>
            </div>

          </div>
        </div>
      </section>

   
      <section className="max-w-7xl mx-auto px-6 py-16 text-center">

        <h2 className="text-3xl font-bold text-gray-900">
          How It Works
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">

          <div>
            <h3 className="text-xl font-semibold text-red-600">
              01. Guide
            </h3>

            <p className="text-gray-600 mt-3">
              Guide adds patients and their prescribed medicine details.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-red-600">
              02. Reminders
            </h3>

            <p className="text-gray-600 mt-3">
              Patients receive reminders according to their schedules.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-red-600">
              03. Monitoring
            </h3>

            <p className="text-gray-600 mt-3">
              Guides monitor medication updates and stock levels.
            </p>
          </div>

        </div>
      </section>

     
      <section className="bg-red-600 py-14 px-6 text-center text-white">

        <h2 className="text-3xl font-bold">
          Take a Step Towards Better Healthcare
        </h2>

        <p className="mt-4">
          Stay connected. Stay healthy. Never miss your medication.
        </p>

        <Link
          to="/login"
          className="inline-flex items-center gap-2 bg-white text-red-600 px-6 py-3 rounded-lg mt-7 font-semibold hover:bg-gray-100"
        >
          Get Started
          <ArrowRight size={18} />
        </Link>

      </section>

    </div>
  );
}

export default HomePage;
