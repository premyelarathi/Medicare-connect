
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut, Sun, Sunset, Moon, CheckCircle } from "lucide-react";

function PatientDashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const [taken, setTaken] = useState([]);

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  }

  function markTaken(id) {
    setTaken([...taken, id]);
  }

  const schedule = [
    {
      title: "Morning",
      time: "8:00 AM",
      icon: <Sun size={25} />,
      medicines: [
        { id: 1, name: "Medicine 1", dosage: "As prescribed" },
        { id: 2, name: "Medicine 2", dosage: "As prescribed" }
      ]
    },
    {
      title: "Afternoon",
      time: "1:00 PM",
      icon: <Sunset size={25} />,
      medicines: [
        { id: 3, name: "Medicine 3", dosage: "As prescribed" }
      ]
    },
    {
      title: "Night",
      time: "8:00 PM",
      icon: <Moon size={25} />,
      medicines: [
        { id: 4, name: "Medicine 4", dosage: "As prescribed" }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-red-50 p-5 md:p-10">
      <div className="mx-auto max-w-6xl">

        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Hello, {user.fullName}!
            </h1>
            <p className="mt-2 text-gray-600">
              Welcome to MediCare Connect
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>

        <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900">
            Today's Medicine Schedule
          </h2>
          <p className="mt-2 text-gray-500">
            Follow your prescribed medicine schedule.
          </p>
        </div>

        <div className="mt-6 space-y-6">
          {schedule.map((item) => (
            <div key={item.title} className="rounded-2xl bg-white p-6 shadow-sm">

              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-xl bg-red-100 p-3 text-red-600">
                  {item.icon}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    {item.title}
                  </h2>
                  <p className="text-gray-500">{item.time}</p>
                </div>
              </div>

              <div className="space-y-4">
                {item.medicines.map((medicine) => (
                  <div
                    key={medicine.id}
                    className="flex flex-col gap-4 rounded-xl border border-gray-200 p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {medicine.name}
                      </h3>
                      <p className="mt-1 text-gray-500">
                        {medicine.dosage}
                      </p>
                    </div>

                    <button
                      onClick={() => markTaken(medicine.id)}
                      disabled={taken.includes(medicine.id)}
                      className="flex items-center justify-center gap-2 rounded-lg bg-green-600 px-5 py-3 font-semibold text-white hover:bg-green-700 disabled:bg-gray-400"
                    >
                      <CheckCircle size={20} />
                      {taken.includes(medicine.id) ? "Taken" : "Mark as Taken"}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default PatientDashboard;
