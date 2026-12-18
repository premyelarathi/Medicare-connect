
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  LogOut, UserPlus, Users, Pill, Bell,
  ImagePlus, X, Plus, Sun, Sunset, Moon,
  LoaderCircle, Image as ImageIcon, Trash2
} from "lucide-react";
import API_URL from "../../services/api";

function GuideDashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const token = localStorage.getItem("token");

  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [patients, setPatients] = useState([]);

  const [notifications, setNotifications] = useState([]);
  const [notificationError, setNotificationError] = useState("");

  const [patientId, setPatientId] = useState("");
  const [patientMedicines, setPatientMedicines] = useState([]);
  const [patientMedicineLoading, setPatientMedicineLoading] = useState(false);
  const [patientMedicineError, setPatientMedicineError] = useState("");

  const [selectedImage, setSelectedImage] = useState("");
  const [deletingMedicine, setDeletingMedicine] = useState("");

  const [morning, setMorning] = useState("");
  const [afternoon, setAfternoon] = useState("");
  const [night, setNight] = useState("");

  const [morningMedicines, setMorningMedicines] = useState([]);
  const [afternoonMedicines, setAfternoonMedicines] = useState([]);
  const [nightMedicines, setNightMedicines] = useState([]);

  const [medicineMessage, setMedicineMessage] = useState("");
  const [medicineError, setMedicineError] = useState("");
  const [medicineLoading, setMedicineLoading] = useState(false);

  async function getNotifications() {
    try {
      const response = await fetch(`${API_URL}/api/notifications/my`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load notifications");
      }

      setNotifications(
        (data.notifications || []).filter(notification => !notification.isRead)
      );

      setNotificationError("");
    } catch (error) {
      setNotificationError(error.message);
    }
  }

  async function getPatients() {
    try {
      const response = await fetch(`${API_URL}/api/patients/my-patients`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load patients");
      }

      setPatients(data.patients || []);
    } catch (error) {
      setError(error.message);
    }
  }

  async function loadPatientMedicines(id) {
    if (!id) {
      setPatientMedicines([]);
      return;
    }

    setPatientMedicineLoading(true);
    setPatientMedicineError("");
    setPatientMedicines([]);

    try {
      const response = await fetch(`${API_URL}/api/medicines/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load patient medicines");
      }

      setPatientMedicines(data.medicines || []);
    } catch (error) {
      setPatientMedicineError(error.message);
    } finally {
      setPatientMedicineLoading(false);
    }
  }

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    getPatients();
    getNotifications();

    const interval = setInterval(getNotifications, 5000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (patientId) {
      loadPatientMedicines(patientId);
    } else {
      setPatientMedicines([]);
    }
  }, [patientId]);

  useEffect(() => {
    function handleEscape(e) {
      if (e.key === "Escape") setSelectedImage("");
    }

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  async function markNotificationRead(id) {
    try {
      const response = await fetch(
        `${API_URL}/api/notifications/${id}/read`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update notification");
      }

      setNotifications(previous =>
        previous.filter(notification => notification._id !== id)
      );

      setNotificationError("");
    } catch (error) {
      setNotificationError(error.message);
    }
  }

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.dispatchEvent(new Event("authChanged"));
    navigate("/login");
  }

  async function handleAddPatient(e) {
    e.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/patients/add`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ phone })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to add patient");
      }

      setMessage(data.message || "Patient added successfully");
      await getPatients();
      setPhone("");
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDeleteMedicine(medicineId) {
    const confirmed = window.confirm(
      "Are you sure you want to remove this medicine?"
    );

    if (!confirmed) return;

    setDeletingMedicine(medicineId);
    setMedicineMessage("");
    setMedicineError("");

    try {
      const response = await fetch(
        `${API_URL}/api/medicines/${medicineId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete medicine");
      }

      setPatientMedicines(previous =>
        previous.filter(medicine => medicine._id !== medicineId)
      );

      setMedicineMessage("Medicine removed successfully");
    } catch (error) {
      setMedicineError(error.message);
    } finally {
      setDeletingMedicine("");
    }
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
      foodTiming: "after_food",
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
    e.target.value = "";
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
        !Number.isInteger(Number(medicine.quantity)) ||
        Number(medicine.quantity) < 1 ||
        !["before_food", "after_food"].includes(medicine.foodTiming) ||
        medicine.totalQuantity === "" ||
        !Number.isInteger(Number(medicine.totalQuantity)) ||
        Number(medicine.totalQuantity) < 0 ||
        medicine.minimumStock === "" ||
        !Number.isInteger(Number(medicine.minimumStock)) ||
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

    if (!patientId) {
      setMedicineError("Please select a patient");
      return;
    }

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
          dosage: `${medicine.quantity} tablet${Number(medicine.quantity) > 1 ? "s" : ""}`,
          quantity: Number(medicine.quantity),
          foodTiming: medicine.foodTiming,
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
      const response = await fetch(`${API_URL}/api/medicines/add`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`
        },
        body: formData
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to add medicines");
      }

      setMedicineMessage(data.message || "Medicines added successfully");

      setMorning("");
      setAfternoon("");
      setNight("");
      setMorningMedicines([]);
      setAfternoonMedicines([]);
      setNightMedicines([]);

      await loadPatientMedicines(patientId);
    } catch (error) {
      setMedicineError(error.message);
    } finally {
      setMedicineLoading(false);
    }
  }

  function getImageUrl(image) {
    if (!image) return "";
    if (image.startsWith("http")) return image;

    return `${API_URL.replace(/\/$/, "")}/${image.replace(/^\//, "")}`;
  }

  function renderImageUpload(slot, index, medicine, imageType) {
    const preview = medicine[`${imageType}Preview`];
    const title = imageType === "front" ? "Front Image" : "Back Image";

    return (
      <div className="min-w-0">
        <label className="mb-2 block text-sm font-medium text-gray-700">
          {title}
        </label>

        <label className="flex min-h-36 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-gray-300 p-3 hover:border-red-500">
          {preview ? (
            <img
              src={preview}
              alt={`${title} preview`}
              className="h-32 w-full rounded-lg object-contain"
            />
          ) : (
            <>
              <ImagePlus size={28} className="text-red-600" />
              <span className="mt-2 text-center text-sm text-gray-600">
                Choose {title}
              </span>
            </>
          )}

          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={e => handleScheduleImageChange(e, slot, index, imageType)}
          />
        </label>

        {preview && (
          <button
            type="button"
            onClick={() => removeScheduleImage(slot, index, imageType)}
            className="mt-2 flex cursor-pointer items-center gap-1 text-sm text-red-600"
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
      <div className="mb-5 min-w-0 rounded-xl border border-gray-200 p-3 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h4 className="text-lg font-semibold text-gray-900">
            {title}
          </h4>

          <input
            type="time"
            value={time}
            onChange={e => setTime(e.target.value)}
            className="w-full cursor-pointer rounded-lg border border-gray-300 px-3 py-2 sm:w-auto"
          />
        </div>

        {medicines.map((medicine, index) => (
          <div key={index} className="mt-4 min-w-0 rounded-xl bg-gray-50 p-3 sm:p-5">
            <div className="mb-3 flex items-center justify-between">
              <h5 className="font-semibold text-gray-800">
                Medicine {index + 1}
              </h5>

              <button
                type="button"
                onClick={() => removeMedicineRow(slot, index)}
                className="cursor-pointer rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
                title="Remove medicine"
              >
                <X size={18} />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="min-w-0">
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Medicine Name
                </label>
                <input
                  type="text"
                  value={medicine.name}
                  onChange={e => updateMedicineRow(slot, index, "name", e.target.value)}
                  placeholder="Enter medicine name"
                  className="w-full min-w-0 rounded-lg border border-gray-300 px-3 py-3 outline-none focus:border-red-500 sm:px-4"
                  required
                />
              </div>

              <div className="min-w-0">
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Dosage (Tablets)
                </label>
                <input
                  type="number"
                  min="1"
                  step="1"
                  value={medicine.quantity}
                  onChange={e => updateMedicineRow(slot, index, "quantity", e.target.value)}
                  placeholder="Example: 1"
                  className="w-full min-w-0 rounded-lg border border-gray-300 px-3 py-3 outline-none focus:border-red-500 sm:px-4"
                  required
                />
              </div>

              <div className="min-w-0">
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Food Timing
                </label>
                <select
                  value={medicine.foodTiming}
                  onChange={e => updateMedicineRow(slot, index, "foodTiming", e.target.value)}
                  className="w-full cursor-pointer min-w-0 rounded-lg border border-gray-300 bg-white px-3 py-3 outline-none focus:border-red-500 sm:px-4"
                  required
                >
                  <option value="before_food">Before Food</option>
                  <option value="after_food">After Food</option>
                </select>
              </div>

              <div className="min-w-0">
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Total Stock (Tablets)
                </label>
                <input
                  type="number"
                  min="0"
                  step="1"
                  value={medicine.totalQuantity}
                  onChange={e => updateMedicineRow(slot, index, "totalQuantity", e.target.value)}
                  placeholder="Available tablets"
                  className="w-full min-w-0 rounded-lg border border-gray-300 px-3 py-3 outline-none focus:border-red-500 sm:px-4"
                  required
                />
              </div>

              <div className="min-w-0">
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Minimum Stock Alert
                </label>
                <input
                  type="number"
                  min="0"
                  step="1"
                  value={medicine.minimumStock}
                  onChange={e => updateMedicineRow(slot, index, "minimumStock", e.target.value)}
                  placeholder="Alert stock level"
                  className="w-full min-w-0 rounded-lg border border-gray-300 px-3 py-3 outline-none focus:border-red-500 sm:px-4"
                  required
                />
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {renderImageUpload(slot, index, medicine, "front")}
              {renderImageUpload(slot, index, medicine, "back")}
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={() => addMedicineRow(slot)}
          className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-red-50 px-4 py-3 font-medium text-red-600 hover:bg-red-100 sm:w-auto"
        >
          <Plus size={18} />
          Add Medicine
        </button>
      </div>
    );
  }

  function renderSavedImage(image, title) {
    const imageUrl = getImageUrl(image);

    return (
      <button
        type="button"
        disabled={!imageUrl}
        onClick={() => imageUrl && setSelectedImage(imageUrl)}
        className="flex h-28 w-24 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-lg border border-gray-300 bg-gray-50 disabled:cursor-default"
        title={imageUrl ? `View ${title}` : `No ${title}`}
      >
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={title}
            className="h-full w-full object-contain"
            onError={e => {
              e.currentTarget.style.display = "none";
            }}
          />
        ) : (
          <div className="flex flex-col items-center gap-1 text-gray-400">
            <ImageIcon size={24} />
            <span className="text-xs">No Image</span>
          </div>
        )}
      </button>
    );
  }

  function renderSavedMedicines(slot, title, icon) {
    const medicines = patientMedicines.filter(item => item.slot === slot);

    return (
      <div className="rounded-xl border border-gray-200 p-4 sm:p-5">
        <div className="mb-4 flex items-center gap-3">
          <div className="rounded-xl bg-red-100 p-3 text-red-600">
            {icon}
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900">{title}</h3>
            <p className="text-sm text-gray-500">
              {medicines[0]?.reminderTime || "Reminder time not set"}
            </p>
          </div>
        </div>

        {medicines.length === 0 ? (
          <p className="rounded-lg bg-gray-50 p-4 text-sm text-gray-500">
            No medicines added for {title.toLowerCase()}.
          </p>
        ) : (
          <div className="space-y-3">
            {medicines.map(medicine => (
              <div
                key={medicine._id}
                className="flex min-w-0 flex-col gap-4 rounded-xl border border-gray-200 p-3 sm:p-4"
              >
                <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-center">
                  <div className="flex shrink-0 gap-3">
                    {renderSavedImage(medicine.frontImage, "Front Image")}
                    {renderSavedImage(medicine.backImage, "Back Image")}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="break-words text-lg font-semibold text-gray-900">
                        {medicine.medicineName}
                      </h4>

                      <button
                        type="button"
                        onClick={() => handleDeleteMedicine(medicine._id)}
                        disabled={deletingMedicine === medicine._id}
                        className="shrink-0 cursor-pointer rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100 disabled:opacity-50"
                        title="Remove Medicine"
                      >
                        {deletingMedicine === medicine._id ? (
                          <LoaderCircle size={18} className="animate-spin" />
                        ) : (
                          <Trash2 size={18} />
                        )}
                      </button>
                    </div>

                    <p className="mt-1 text-sm text-gray-600">
                      Dosage: {medicine.dosage || `${medicine.doseQuantity} tablet(s)`}
                    </p>

                    <p className="mt-1 text-sm text-gray-600">
                      {medicine.foodTiming === "before_food"
                        ? "Before Food"
                        : medicine.foodTiming === "after_food"
                          ? "After Food"
                          : ""}
                    </p>

                    <p className="mt-1 text-sm text-gray-600">
                      Stock: {medicine.quantity} tablets
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                      Minimum Stock: {medicine.minimumStock}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  const unreadCount = notifications.length;

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-red-50 px-3 py-5 sm:px-5 md:px-8 md:py-8">
      <div className="mx-auto w-full max-w-6xl">

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              Guide Dashboard
            </h1>
            <p className="mt-2 break-words text-gray-600">
              Welcome, {user?.fullName || "Guide"}
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-red-600 px-5 py-3 text-white hover:bg-red-700 sm:w-auto"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:grid-cols-2 lg:grid-cols-3 sm:gap-6">
          <div className="rounded-xl bg-white p-5 shadow-sm sm:p-6">
            <Users size={28} className="text-red-600" />
            <h2 className="mt-3 text-xl font-semibold text-gray-900">My Patients</h2>
            <p className="mt-2 text-sm text-gray-500">View and manage your patients.</p>
            <p className="mt-3 text-2xl font-bold text-red-600">{patients.length}</p>
            <span className="text-sm text-gray-500">Connected Patients</span>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm sm:p-6">
            <Pill size={28} className="text-red-600" />
            <h2 className="mt-3 text-xl font-semibold text-gray-900">Medicines</h2>
            <p className="mt-2 text-sm text-gray-500">Manage prescribed medicines.</p>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm sm:col-span-2 sm:p-6 lg:col-span-1">
            <Bell size={28} className="text-red-600" />
            <h2 className="mt-3 text-xl font-semibold text-gray-900">Notifications</h2>
            <p className="mt-2 text-sm text-gray-500">Check medicine and stock alerts.</p>
            <p className="mt-3 text-2xl font-bold text-red-600">{unreadCount}</p>
            <span className="text-sm text-gray-500">Unread Notifications</span>
          </div>
        </div>

        <div className="mt-6 rounded-2xl bg-white p-4 shadow-sm sm:mt-8 sm:p-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="flex items-center gap-3 text-xl font-bold text-gray-900 sm:text-2xl">
              <Bell className="text-red-600" size={26} />
              Notifications
            </h2>

            <span className="w-fit rounded-lg bg-red-50 px-4 py-2 text-sm font-semibold text-red-600">
              {unreadCount} Unread
            </span>
          </div>

          {notificationError && (
            <p className="mt-4 text-sm text-red-600">{notificationError}</p>
          )}

          {notifications.length === 0 ? (
            <p className="mt-5 text-center text-gray-500">
              No new notifications.
            </p>
          ) : (
            <div className="mt-5 space-y-3">
              {notifications.map(notification => (
                <div
                  key={notification._id}
                  className="flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex min-w-0 items-start gap-3">
                    <Bell size={20} className="mt-1 shrink-0 text-red-600" />
                    <div className="min-w-0">
                      <p className="break-words text-sm text-gray-800">
                        {notification.message}
                      </p>
                      <p className="mt-1 text-xs text-gray-400">
                        {new Date(notification.createdAt).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => markNotificationRead(notification._id)}
                    className="w-full shrink-0 cursor-pointer rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 sm:w-auto"
                  >
                    Mark as Read
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-6 rounded-2xl bg-white p-4 shadow-sm sm:mt-8 sm:p-6">
          <div className="flex items-center gap-3">
            <UserPlus size={26} className="shrink-0 text-red-600" />
            <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
              Add Patient
            </h2>
          </div>

          <p className="mt-2 text-sm text-gray-500 sm:text-base">
            Enter the registered phone number of your patient.
          </p>

          <form onSubmit={handleAddPatient} className="mt-5 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <input
              type="tel"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              placeholder="Enter patient phone number"
              pattern="[6-9][0-9]{9}"
              maxLength="10"
              className="w-full min-w-0 rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-red-500"
              required
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full cursor-pointer rounded-lg bg-red-600 px-6 py-3 font-semibold text-white hover:bg-red-700 disabled:opacity-50 sm:w-auto sm:shrink-0"
            >
              {loading ? "Adding..." : "Add Patient"}
            </button>
          </form>

          {message && (
            <p className="mt-4 break-words text-sm font-medium text-green-600">
              {message}
            </p>
          )}

          {error && (
            <p className="mt-4 break-words text-sm font-medium text-red-600">
              {error}
            </p>
          )}
        </div>

        <div className="mt-6 rounded-2xl bg-white p-4 shadow-sm sm:mt-8 sm:p-6">
          <div className="flex items-center gap-3">
            <Pill size={26} className="shrink-0 text-red-600" />
            <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
              Patient Medicine Details
            </h2>
          </div>

          <div className="mt-5">
            <label className="mb-2 block font-medium text-gray-700">
              Select Patient
            </label>

            <select
              value={patientId}
              onChange={e => {
                setPatientId(e.target.value);
                setMedicineMessage("");
                setMedicineError("");
              }}
              className="w-full cursor-pointer min-w-0 rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-red-500"
            >
              <option value="">Choose Patient</option>
              {patients.map(patient => (
                <option
                  key={patient._id || patient.id}
                  value={patient._id || patient.id}
                >
                  {patient.fullName} - {patient.phone}
                </option>
              ))}
            </select>
          </div>

          {patientId && (
            <div className="mt-6 space-y-5">
              <h3 className="text-lg font-bold text-gray-900">
                Assigned Medicines
              </h3>

              {patientMedicineLoading ? (
                <div className="flex items-center justify-center gap-2 rounded-xl bg-gray-50 p-8 text-gray-600">
                  <LoaderCircle className="animate-spin" size={22} />
                  Loading medicines...
                </div>
              ) : patientMedicineError ? (
                <p className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
                  {patientMedicineError}
                </p>
              ) : patientMedicines.length === 0 ? (
                <p className="rounded-lg bg-gray-50 p-5 text-center text-gray-500">
                  No medicines assigned to this patient yet.
                </p>
              ) : (
                <div className="space-y-4">
                  {renderSavedMedicines("morning", "Morning", <Sun size={24} />)}
                  {renderSavedMedicines("afternoon", "Afternoon", <Sunset size={24} />)}
                  {renderSavedMedicines("night", "Night", <Moon size={24} />)}
                </div>
              )}
            </div>
          )}
        </div>

        {medicineMessage && (
          <p className="mt-4 rounded-lg bg-green-50 p-3 text-sm font-medium text-green-700">
            {medicineMessage}
          </p>
        )}

        {medicineError && (
          <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm font-medium text-red-600">
            {medicineError}
          </p>
        )}

        <div className="mt-6 rounded-2xl bg-white p-4 shadow-sm sm:mt-8 sm:p-6">
          <div className="flex items-center gap-3">
            <Pill size={26} className="shrink-0 text-red-600" />
            <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
              Add Medicine
            </h2>
          </div>

          <form onSubmit={handleAddMedicine} className="mt-6 space-y-5">
            <div>
              <label className="mb-2 block font-medium text-gray-700">
                Select Patient
              </label>

              <select
                value={patientId}
                onChange={e => {
                  setPatientId(e.target.value);
                  setMedicineMessage("");
                  setMedicineError("");
                }}
                className="w-full cursor-pointer min-w-0 rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-red-500"
                required
              >
                <option value="">Choose Patient</option>
                {patients.map(patient => (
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
              className="w-full cursor-pointer rounded-lg bg-red-600 px-6 py-3 font-semibold text-white hover:bg-red-700 disabled:opacity-50"
            >
              {medicineLoading ? "Uploading..." : "Save Medicine"}
            </button>
          </form>
        </div>

        {patients.length > 0 && (
          <div className="mt-6 rounded-2xl bg-white p-4 shadow-sm sm:mt-8 sm:p-6">
            <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
              My Patients
            </h2>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {patients.map(patient => (
                <button
                  type="button"
                  key={patient._id || patient.id}
                  onClick={() => {
                    setPatientId(patient._id || patient.id);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className={`min-w-0 cursor-pointer rounded-lg border p-4 text-left transition hover:border-red-400 ${
                    patientId === (patient._id || patient.id)
                      ? "border-red-500 bg-red-50"
                      : "border-gray-200"
                  }`}
                >
                  <h3 className="break-words font-semibold text-gray-900">
                    {patient.fullName}
                  </h3>
                  <p className="mt-1 break-all text-sm text-gray-500">
                    {patient.phone}
                  </p>
                  <p className="mt-2 text-sm font-medium text-red-600">
                    View Medicines
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}

      </div>

      {selectedImage && (
        <div
          onClick={() => setSelectedImage("")}
          className="fixed inset-0 z-50 flex cursor-pointer items-center justify-center bg-black/80 p-4"
        >
          <button
            type="button"
            onClick={() => setSelectedImage("")}
            className="absolute right-4 top-4 cursor-pointer rounded-full bg-white p-2 text-gray-800 hover:bg-gray-200"
            aria-label="Close image preview"
          >
            <X size={24} />
          </button>

          <img
            src={selectedImage}
            alt="Medicine preview"
            onClick={e => e.stopPropagation()}
            className="max-h-[85vh] max-w-full rounded-xl bg-white object-contain shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}

export default GuideDashboard;
