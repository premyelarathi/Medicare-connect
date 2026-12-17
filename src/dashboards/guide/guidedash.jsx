import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  LogOut, UserPlus, Users, Pill, Bell,
  ImagePlus, X, Plus
} from "lucide-react";

function GuideDashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [patients, setPatients] = useState([]);

  const [patientId, setPatientId] = useState("");

  const [morning, setMorning] = useState("");
  const [afternoon, setAfternoon] = useState("");
  const [night, setNight] = useState("");

  const [morningMedicines, setMorningMedicines] = useState([]);
  const [afternoonMedicines, setAfternoonMedicines] = useState([]);
  const [nightMedicines, setNightMedicines] = useState([]);

  const [medicineMessage, setMedicineMessage] = useState("");
  const [medicineError, setMedicineError] = useState("");
  const [medicineLoading, setMedicineLoading] = useState(false);

  useEffect(() => {
    async function getPatients() {
      try {
        const response = await fetch("http://localhost:5000/api/patients/my-patients", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        });

        const data = await response.json();

        if (response.ok) {
          setPatients(data.patients);
        } else {
          setError(data.message);
        }
      } catch (error) {
        setError("Unable to load patients");
      }
    }

    getPatients();
  }, []);

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  }

  async function handleAddPatient(e) {
    e.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/patients/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify({ phone })
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message);
      } else {
        setMessage(data.message);
        setPatients([...patients, data.patient]);
        setPhone("");
      }
    } catch (error) {
      setError("Unable to connect to server");
    }

    setLoading(false);
  }

  function getMedicines(slot) {
    if (slot === "morning") return morningMedicines;
    if (slot === "afternoon") return afternoonMedicines;
    return nightMedicines;
  }

  function setMedicines(slot, medicines) {
    if (slot === "morning") {
      setMorningMedicines(medicines);
    } else if (slot === "afternoon") {
      setAfternoonMedicines(medicines);
    } else {
      setNightMedicines(medicines);
    }
  }

  function addMedicineRow(slot) {
    const newMedicine = {
      name: "",
      quantity: "",
      totalQuantity: "",
      minimumStock: "",
      frontImage: null,
      backImage: null,
      frontPreview: "",
      backPreview: ""
    };

    setMedicines(slot, [...getMedicines(slot), newMedicine]);
  }

  function updateMedicineRow(slot, index, field, value) {
    const medicines = [...getMedicines(slot)];
    medicines[index] = { ...medicines[index], [field]: value };
    setMedicines(slot, medicines);
  }

  function handleScheduleImageChange(e, slot, index, imageType) {
    const file = e.target.files[0];

    if (!file) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setMedicineError("Only JPG, PNG and WEBP images are allowed");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMedicineError("Image size should be below 5 MB");
      e.target.value = "";
      return;
    }

    setMedicineError("");

    const medicines = [...getMedicines(slot)];
    const oldPreview = medicines[index][`${imageType}Preview`];

    if (oldPreview) URL.revokeObjectURL(oldPreview);

    medicines[index] = {
      ...medicines[index],
      [imageType === "front" ? "frontImage" : "backImage"]: file,
      [`${imageType}Preview`]: URL.createObjectURL(file)
    };

    setMedicines(slot, medicines);
  }

  function removeScheduleImage(slot, index, imageType) {
    const medicines = [...getMedicines(slot)];
    const preview = medicines[index][`${imageType}Preview`];

    if (preview) URL.revokeObjectURL(preview);

    medicines[index] = {
      ...medicines[index],
      [imageType === "front" ? "frontImage" : "backImage"]: null,
      [`${imageType}Preview`]: ""
    };

    setMedicines(slot, medicines);
  }

  function removeMedicineRow(slot, index) {
    const medicines = [...getMedicines(slot)];
    const medicine = medicines[index];

    if (medicine.frontPreview) URL.revokeObjectURL(medicine.frontPreview);
    if (medicine.backPreview) URL.revokeObjectURL(medicine.backPreview);

    setMedicines(slot, medicines.filter((_, i) => i !== index));
  }

  function validateSchedule() {
    const allMedicines = [
      ...morningMedicines,
      ...afternoonMedicines,
      ...nightMedicines
    ];

    if (allMedicines.length === 0) {
      setMedicineError("Please add at least one medicine");
      return false;
    }

    for (const medicine of allMedicines) {
      if (
        !medicine.name.trim() ||
        !medicine.quantity ||
        Number(medicine.quantity) < 1 ||
        medicine.totalQuantity === "" ||
        Number(medicine.totalQuantity) < 0 ||
        medicine.minimumStock === "" ||
        Number(medicine.minimumStock) < 0
      ) {
        setMedicineError("Please fill all medicine details with valid quantities");
        return false;
      }

      if (Number(medicine.minimumStock) > Number(medicine.totalQuantity)) {
        setMedicineError("Minimum stock alert cannot be greater than total stock");
        return false;
      }
    }

    return true;
  }

  async function handleAddMedicine(e) {
    e.preventDefault();
    setMedicineMessage("");
    setMedicineError("");

    if (!validateSchedule()) return;

    setMedicineLoading(true);

    const formData = new FormData();
    formData.append("patientId", patientId);
    formData.append("morning", morning);
    formData.append("afternoon", afternoon);
    formData.append("night", night);

    const schedule = {
      morning: [],
      afternoon: [],
      night: []
    };

    const slots = [
      ["morning", morningMedicines],
      ["afternoon", afternoonMedicines],
      ["night", nightMedicines]
    ];

    slots.forEach(([slot, medicines]) => {
      medicines.forEach((medicine, index) => {
        const frontImageField = `${slot}_${index}_frontImage`;
        const backImageField = `${slot}_${index}_backImage`;

        schedule[slot].push({
          name: medicine.name,
          quantity: Number(medicine.quantity),
          totalQuantity: Number(medicine.totalQuantity),
          minimumStock: Number(medicine.minimumStock),
          frontImageField: medicine.frontImage ? frontImageField : "",
          backImageField: medicine.backImage ? backImageField : ""
        });

        if (medicine.frontImage) {
          formData.append(frontImageField, medicine.frontImage);
        }

        if (medicine.backImage) {
          formData.append(backImageField, medicine.backImage);
        }
      });
    });

    formData.append("schedule", JSON.stringify(schedule));

    try {
      const response = await fetch("http://localhost:5000/api/medicines/add", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        },
        body: formData
      });

      const data = await response.json();

      if (!response.ok) {
        setMedicineError(data.message);
      } else {
        setMedicineMessage(data.message);

        setPatientId("");
        setMorning("");
        setAfternoon("");
        setNight("");
        setMorningMedicines([]);
        setAfternoonMedicines([]);
        setNightMedicines([]);
      }
    } catch (error) {
      setMedicineError("Unable to connect to server");
    }

    setMedicineLoading(false);
  }

  function renderImageUpload(slot, index, medicine, imageType) {
    const preview = medicine[`${imageType}Preview`];
    const title = imageType === "front" ? "Front Image" : "Back Image";

    return (
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          {title}
        </label>

        <label className="flex min-h-36 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 p-3 hover:border-red-500">
          {preview ? (
            <img
              src={preview}
              alt={`${title} preview`}
              className="h-32 w-full rounded-lg object-contain"
            />
          ) : (
            <>
              <ImagePlus size={28} className="text-red-600" />
              <span className="mt-2 text-sm text-gray-600">
                Choose {title}
              </span>
            </>
          )}

          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={(e) => handleScheduleImageChange(e, slot, index, imageType)}
          />
        </label>

        {preview && (
          <button
            type="button"
            onClick={() => removeScheduleImage(slot, index, imageType)}
            className="mt-2 flex items-center gap-1 text-sm text-red-600"
          >
            <X size={16} />
            Remove {title}
          </button>
        )}
      </div>
    );
  }

  function renderSchedule(slot, title, time, setTime, medicines) {
    return (
      <div className="mb-5 rounded-xl border border-gray-200 p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h4 className="text-lg font-semibold text-gray-900">{title}</h4>

          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2"
          />
        </div>

        {medicines.map((medicine, index) => (
          <div key={index} className="mt-4 rounded-xl bg-gray-50 p-4">
            <div className="mb-3 flex items-center justify-between">
              <h5 className="font-semibold text-gray-800">
                Medicine {index + 1}
              </h5>

              <button
                type="button"
                onClick={() => removeMedicineRow(slot, index)}
                className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
                title="Remove medicine"
              >
                <X size={18} />
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Medicine Name
                </label>
                <input
                  type="text"
                  value={medicine.name}
                  onChange={(e) => updateMedicineRow(slot, index, "name", e.target.value)}
                  placeholder="Enter medicine name"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-red-500"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Tablets per Dose
                </label>
                <input
                  type="number"
                  min="1"
                  value={medicine.quantity}
                  onChange={(e) => updateMedicineRow(slot, index, "quantity", e.target.value)}
                  placeholder="Example: 1"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-red-500"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Total Stock (Tablets)
                </label>
                <input
                  type="number"
                  min="0"
                  value={medicine.totalQuantity}
                  onChange={(e) => updateMedicineRow(slot, index, "totalQuantity", e.target.value)}
                  placeholder="Available tablets"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-red-500"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Minimum Stock Alert
                </label>
                <input
                  type="number"
                  min="0"
                  value={medicine.minimumStock}
                  onChange={(e) => updateMedicineRow(slot, index, "minimumStock", e.target.value)}
                  placeholder="Alert stock level"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-red-500"
                  required
                />
              </div>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {renderImageUpload(slot, index, medicine, "front")}
              {renderImageUpload(slot, index, medicine, "back")}
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={() => addMedicineRow(slot)}
          className="mt-4 flex items-center gap-2 rounded-lg bg-red-50 px-4 py-2 font-medium text-red-600 hover:bg-red-100"
        >
          <Plus size={18} />
          Add Medicine
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-red-50 p-6 md:p-10">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Guide Dashboard
            </h1>
            <p className="mt-2 text-gray-600">
              Welcome, {user.fullName}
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

        {/* Dashboard Cards */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <Users size={28} className="text-red-600" />
            <h2 className="mt-3 text-xl font-semibold text-gray-900">My Patients</h2>
            <p className="mt-2 text-gray-500">View and manage your patients.</p>
            <p className="mt-3 text-2xl font-bold text-red-600">{patients.length}</p>
            <span className="text-sm text-gray-500">Connected Patients</span>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <Pill size={28} className="text-red-600" />
            <h2 className="mt-3 text-xl font-semibold text-gray-900">Medicines</h2>
            <p className="mt-2 text-gray-500">Manage prescribed medicines.</p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <Bell size={28} className="text-red-600" />
            <h2 className="mt-3 text-xl font-semibold text-gray-900">Notifications</h2>
            <p className="mt-2 text-gray-500">Check medicine and stock alerts.</p>
          </div>
        </div>

        {/* Add Patient */}
        <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <UserPlus size={26} className="text-red-600" />
            <h2 className="text-2xl font-bold text-gray-900">Add Patient</h2>
          </div>

          <p className="mt-2 text-gray-500">
            Enter the registered phone number of your patient.
          </p>

          <form onSubmit={handleAddPatient} className="mt-6 flex flex-col gap-4 sm:flex-row">
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter patient phone number"
              pattern="[6-9][0-9]{9}"
              maxLength="10"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-red-500"
              required
            />

            <button
              type="submit"
              disabled={loading}
              className="rounded-lg bg-red-600 px-6 py-3 font-semibold text-white hover:bg-red-700 disabled:opacity-50"
            >
              {loading ? "Adding..." : "Add Patient"}
            </button>
          </form>

          {message && <p className="mt-4 text-sm font-medium text-green-600">{message}</p>}
          {error && <p className="mt-4 text-sm font-medium text-red-600">{error}</p>}
        </div>

        {/* Add Medicine */}
        <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <Pill size={26} className="text-red-600" />
            <h2 className="text-2xl font-bold text-gray-900">Add Medicine</h2>
          </div>

          <form onSubmit={handleAddMedicine} className="mt-6 space-y-5">
            <div>
              <label className="mb-2 block font-medium text-gray-700">
                Select Patient
              </label>
              <select
                value={patientId}
                onChange={(e) => setPatientId(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-red-500"
                required
              >
                <option value="">Choose Patient</option>
                {patients.map((patient) => (
                  <option
                    key={patient._id || patient.id}
                    value={patient._id || patient.id}
                  >
                    {patient.fullName} - {patient.phone}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <h3 className="mb-4 text-lg font-semibold text-gray-900">
                Medicine Schedule
              </h3>

              {renderSchedule("morning", "Morning", morning, setMorning, morningMedicines)}
              {renderSchedule("afternoon", "Afternoon", afternoon, setAfternoon, afternoonMedicines)}
              {renderSchedule("night", "Night", night, setNight, nightMedicines)}

              <p className="mt-3 text-sm text-gray-500">
                JPG, PNG or WEBP images only. Maximum 5 MB per image.
              </p>
            </div>

            <button
              type="submit"
              disabled={medicineLoading || patients.length === 0}
              className="w-full rounded-lg bg-red-600 px-6 py-3 font-semibold text-white hover:bg-red-700 disabled:opacity-50"
            >
              {medicineLoading ? "Uploading..." : "Save Medicine"}
            </button>

            {medicineMessage && (
              <p className="text-sm font-medium text-green-600">{medicineMessage}</p>
            )}

            {medicineError && (
              <p className="text-sm font-medium text-red-600">{medicineError}</p>
            )}
          </form>
        </div>

        {/* Patient List */}
        {patients.length > 0 && (
          <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900">My Patients</h2>

            <div className="mt-4 space-y-3">
              {patients.map((patient) => (
                <div
                  key={patient._id || patient.id}
                  className="rounded-lg border border-gray-200 p-4"
                >
                  <h3 className="font-semibold text-gray-900">{patient.fullName}</h3>
                  <p className="mt-1 text-sm text-gray-500">{patient.phone}</p>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default GuideDashboard;