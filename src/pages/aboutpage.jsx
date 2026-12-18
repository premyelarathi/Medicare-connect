
import {
  HeartPulse,
  Users,
  BellRing,
  ShieldCheck,
  Pill,
  Clock,
  Heart,
  Target,
  Eye,
  HandHeart
} from "lucide-react";

function AboutPage() {
  const features = [
    {
      icon: Pill,
      title: "Medicine Management",
      desc: "Store medicine names, dosage details and medicine strip images for easy reference."
    },
    {
      icon: BellRing,
      title: "Medication Reminders",
      desc: "Organize medication schedules into Morning, Afternoon and Night."
    },
    {
      icon: Users,
      title: "Family Monitoring",
      desc: "Connect patients with family caregivers to support medication management."
    },
    {
      icon: Clock,
      title: "Custom Timings",
      desc: "Set suitable reminder times according to individual medication schedules."
    },
    {
      icon: ShieldCheck,
      title: "Medicine Stock Tracking",
      desc: "Monitor medicine quantities and receive low-stock alerts."
    },
    {
      icon: Heart,
      title: "Patient-Friendly Design",
      desc: "A simple and accessible interface designed with elderly patients in mind."
    }
  ];

  return (
    <div className="bg-white text-gray-800 w-full overflow-hidden">

      <section className="bg-red-50 px-4 sm:px-6 py-14 sm:py-20 text-center">
        <p className="text-red-600 font-semibold uppercase tracking-widest mb-3 text-xs sm:text-sm">
          About MediCare Connect
        </p>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-5 sm:mb-6 leading-tight">
          Caring for Your Health,
          <span className="text-red-600"> Together.</span>
        </h1>

        <p className="max-w-3xl mx-auto text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed">
          MediCare Connect is a smart medication reminder and family
          monitoring platform designed to help patients manage their
          medicines and keep families connected through better care.
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-20 grid md:grid-cols-2 gap-8 sm:gap-12 items-center">

        <div className="bg-red-50 rounded-3xl p-6 sm:p-12 flex justify-center items-center">
          <div className="bg-white rounded-full p-7 sm:p-10 shadow-lg">
            <HeartPulse size={90} className="sm:hidden text-red-600" strokeWidth={1.5} />
            <HeartPulse size={120} className="hidden sm:block text-red-600" strokeWidth={1.5} />
          </div>
        </div>

        <div>
          <p className="text-red-600 font-semibold mb-3 text-sm">
            WHO WE ARE
          </p>

          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-5 sm:mb-6">
            Making Medication Management Easier
          </h2>

          <p className="text-gray-600 leading-relaxed mb-4 text-sm sm:text-base">
            Managing multiple medicines every day can be challenging,
            especially for elderly people and patients who need regular
            medication.
          </p>

          <p className="text-gray-600 leading-relaxed mb-4 text-sm sm:text-base">
            Busy family members may not always be available to remind
            their loved ones about their medication schedules.
          </p>

          <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
            MediCare Connect helps bridge this gap by connecting patients
            with their family caregivers through medication reminders,
            medicine information and monitoring features.
          </p>
        </div>

      </section>

      <section className="bg-gray-50 px-4 sm:px-6 py-12 sm:py-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8">

          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="bg-red-100 w-12 sm:w-14 h-12 sm:h-14 rounded-xl flex items-center justify-center mb-5 sm:mb-6">
              <Target className="text-red-600" size={28} />
            </div>

            <h2 className="text-xl sm:text-2xl font-bold mb-4">Our Mission</h2>

            <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
              To make medication management simpler and more accessible
              by helping patients follow their medication schedules
              and enabling families to stay involved in their care.
            </p>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="bg-red-100 w-12 sm:w-14 h-12 sm:h-14 rounded-xl flex items-center justify-center mb-5 sm:mb-6">
              <Eye className="text-red-600" size={28} />
            </div>

            <h2 className="text-xl sm:text-2xl font-bold mb-4">Our Vision</h2>

            <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
              To build a connected healthcare support system where
              technology helps families care for their loved ones
              with greater confidence and convenience.
            </p>
          </div>

        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-20">

        <div className="text-center mb-10 sm:mb-14">
          <p className="text-red-600 font-semibold mb-3 text-sm">
            WHAT WE OFFER
          </p>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
            Designed for Better Medication Care
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-sm sm:text-base">
            Simple and useful features that help patients and family
            caregivers manage daily medication routines.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">

          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="p-6 sm:p-7 rounded-2xl border border-gray-100 hover:border-red-200 hover:shadow-lg transition duration-300"
              >
                <div className="bg-red-50 w-12 sm:w-14 h-12 sm:h-14 rounded-xl flex items-center justify-center mb-5">
                  <Icon size={28} className="text-red-600" />
                </div>

                <h3 className="text-lg sm:text-xl font-bold mb-3">
                  {item.title}
                </h3>

                <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                  {item.desc}
                </p>
              </div>
            );
          })}

        </div>
      </section>

      <section className="bg-red-600 px-4 sm:px-6 py-12 sm:py-16 text-center text-white">
        <HandHeart size={42} className="mx-auto mb-5 sm:w-12 sm:h-12" />

        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-5">
          Because Every Dose Matters.
        </h2>

        <p className="max-w-2xl mx-auto text-red-100 text-sm sm:text-base lg:text-lg leading-relaxed">
          We believe technology should bring families closer and make
          everyday healthcare management easier.
        </p>
      </section>

    </div>
  );
}

export default AboutPage;
