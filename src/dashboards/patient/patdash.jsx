
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  LogOut,
  Sun,
  Sunset,
  Moon,
  CheckCircle,
  Bell,
  LoaderCircle,
  X,
  Image as ImageIcon
} from "lucide-react";
import API_URL from "../../services/api";

function PatientDashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "null");
  const userId = user?._id || user?.id;
  const token = localStorage.getItem("token");

  const [medicines, setMedicines] = useState([]);
  const [taken, setTaken] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [confirming, setConfirming] = useState([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [selectedImage, setSelectedImage] = useState("");
  const [imageErrors, setImageErrors] = useState([]);

  const schedule = [
    {
      title: "Morning",
      slot: "morning",
      time: "8:00 AM",
      icon: <Sun size={25} />
    },
    {
      title: "Afternoon",
      slot: "afternoon",
      time: "1:00 PM",
      icon: <Sunset size={25} />
    },
    {
      title: "Night",
      slot: "night",
      time: "8:00 PM",
      icon: <Moon size={25} />
    }
  ];

  async function loadNotifications() {
    try {
      const response = await fetch(
        `${API_URL}/api/notifications/my`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch notifications");
      }

      setNotifications(
        (data.notifications || []).filter(
          notification => !notification.isRead
        )
      );
    } catch (error) {
      setError(error.message);
    }
  }

  async function loadDashboard() {
    try {
      setLoading(true);
      setError("");

      const medicineResponse = await fetch(
        `${API_URL}/api/medicines/${userId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const medicineData = await medicineResponse.json();

      if (!medicineResponse.ok) {
        throw new Error(
          medicineData.message || "Failed to fetch medicines"
        );
      }

      setMedicines(medicineData.medicines || []);

      const doseResponse = await fetch(
        `${API_URL}/api/doses/today`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const doseData = await doseResponse.json();

      if (!doseResponse.ok) {
        throw new Error(
          doseData.message || "Failed to fetch dose history"
        );
      }

      setTaken(
        (doseData.logs || []).map(log =>
          typeof log.medicine === "object"
            ? log.medicine?._id
            : log.medicine
        )
      );

      await loadNotifications();

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!userId || !token) {
      navigate("/login");
      return;
    }

    loadDashboard();
  }, [userId, token, navigate]);

  useEffect(() => {
    if (!token) return;

    const interval = setInterval(() => {
      loadNotifications();
    }, 5000);

    return () => clearInterval(interval);
  }, [token]);

  useEffect(() => {
    function handleEscape(e) {
      if (e.key === "Escape") {
        setSelectedImage("");
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  async function markTaken(medicine) {
    if (
      taken.includes(medicine._id) ||
      confirming.includes(medicine._id)
    ) {
      return;
    }

    if (medicine.quantity < medicine.doseQuantity) {
      setError("Insufficient medicine stock.");
      return;
    }

    setConfirming(previous => [...previous, medicine._id]);
    setMessage("");
    setError("");

    try {
      const response = await fetch(
        `${API_URL}/api/doses/confirm`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            medicineId: medicine._id,
            slot: medicine.slot
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Dose confirmation failed"
        );
      }

      setTaken(previous =>
        previous.includes(medicine._id)
          ? previous
          : [...previous, medicine._id]
      );

      setMedicines(previous =>
        previous.map(item =>
          item._id === medicine._id
            ? {
                ...item,
                quantity: data.medicine.quantity
              }
            : item
        )
      );

      setMessage(
        data.message || "Dose confirmed successfully"
      );

      await loadNotifications();

    } catch (error) {
      setError(error.message);
    } finally {
      setConfirming(previous =>
        previous.filter(id => id !== medicine._id)
      );
    }
  }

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
        throw new Error(
          data.message || "Failed to update notification"
        );
      }

      setNotifications(previous =>
        previous.filter(item => item._id !== id)
      );

    } catch (error) {
      setError(error.message);
    }
  }

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.dispatchEvent(new Event("authChanged"));
    navigate("/login");
  }

  function getImageUrl(image) {
    if (!image) return "";

    if (image.startsWith("http")) return image;

    return `${API_URL.replace(/\/$/, "")}/${image.replace(/^\//, "")}`;
  }

  function handleImageError(imageKey) {
    setImageErrors(previous =>
      previous.includes(imageKey)
        ? previous
        : [...previous, imageKey]
    );
  }

  function renderMedicineImage(medicine, type) {
    const image = type === "front"
      ? medicine.frontImage
      : medicine.backImage;

    const imageUrl = getImageUrl(image);
    const imageKey = `${medicine._id}-${type}`;
    const hasError = imageErrors.includes(imageKey);

    return (
      <button
        type="button"
        onClick={() => {
          if (imageUrl && !hasError) {
            setSelectedImage(imageUrl);
          }
        }}
        disabled={!imageUrl || hasError}
        title={
          imageUrl && !hasError
            ? `View ${type} image`
            : `No ${type} image`
        }
        className="flex h-28 w-24 shrink-0 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-lg border border-gray-300 bg-gray-50 disabled:cursor-default"
      >
        {imageUrl && !hasError ? (
          <img
            src={imageUrl}
            alt={`${medicine.medicineName} ${type}`}
            onError={() => handleImageError(imageKey)}
            className="h-full w-full object-contain"
          />
        ) : (
          <>
            <ImageIcon size={26} className="text-gray-400" />
            <span className="mt-1 text-xs text-gray-400">
              No {type === "front" ? "Front" : "Back"}
            </span>
          </>
        )}
      </button>
    );
  }

  const unreadCount = notifications.length;

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-red-50 px-3 py-5 sm:px-5 md:px-8 md:py-8">
      <div className="mx-auto w-full max-w-6xl">

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <h1 className="break-words text-2xl font-bold text-gray-900 sm:text-3xl">
              Hello, {user?.fullName || "Patient"}!
            </h1>

            <p className="mt-2 text-sm text-gray-600 sm:text-base">
              Welcome to MediCare Connect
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

        <div className="mt-6 rounded-2xl bg-white p-4 shadow-sm sm:mt-8 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
                Today's Medicine Schedule
              </h2>

              <p className="mt-2 text-sm text-gray-500 sm:text-base">
                Follow your prescribed medicine schedule.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-lg bg-red-50 px-4 py-3 text-red-600">
              <Bell size={20} />
              <span className="font-semibold">
                {unreadCount} Notifications
              </span>
            </div>
          </div>
        </div>

        {notifications.length > 0 && (
          <div className="mt-5 space-y-3">
            {notifications.slice(0, 5).map(notification => (
              <div
                key={notification._id}
                className="flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <Bell
                    className="mt-1 shrink-0 text-red-600"
                    size={20}
                  />

                  <div className="min-w-0">
                    <p className="break-words text-sm text-gray-700">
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

        {message && (
          <div className="mt-5 rounded-xl bg-green-50 p-4 text-sm font-medium text-green-700">
            {message}
          </div>
        )}

        {error && (
          <div className="mt-5 flex items-start justify-between gap-3 rounded-xl bg-red-100 p-4 text-sm text-red-700">
            <p>{error}</p>

            <button
              onClick={() => setError("")}
              className="cursor-pointer shrink-0"
              aria-label="Close error"
            >
              <X size={18} />
            </button>
          </div>
        )}

        {loading ? (
          <div className="mt-8 flex items-center justify-center gap-2 rounded-2xl bg-white p-8 text-gray-600">
            <LoaderCircle size={22} className="animate-spin" />
            Loading medicines...
          </div>
        ) : medicines.length === 0 ? (
          <div className="mt-8 rounded-2xl bg-white p-8 text-center text-gray-600">
            No medicines assigned yet.
          </div>
        ) : (
          <div className="mt-6 space-y-5 sm:space-y-6">
            {schedule.map(item => {
              const slotMedicines = medicines.filter(
                medicine => medicine.slot === item.slot
              );

              if (slotMedicines.length === 0) return null;

              return (
                <div
                  key={item.slot}
                  className="min-w-0 rounded-2xl bg-white p-4 shadow-sm sm:p-6"
                >
                  <div className="mb-5 flex items-center gap-3">
                    <div className="shrink-0 rounded-xl bg-red-100 p-3 text-red-600">
                      {item.icon}
                    </div>

                    <div>
                      <h2 className="text-lg font-bold text-gray-900 sm:text-xl">
                        {item.title}
                      </h2>

                      <p className="text-sm text-gray-500">
                        {slotMedicines[0].reminderTime || item.time}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 sm:space-y-4">
                    {slotMedicines.map(medicine => {
                      const isTaken = taken.includes(medicine._id);
                      const isConfirming = confirming.includes(medicine._id);

                      return (
                        <div
                          key={medicine._id}
                          className="flex min-w-0 flex-col gap-4 rounded-xl border border-gray-200 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
                        >
                          <div className="flex min-w-0 flex-1 items-center gap-4">
                            <div className="flex shrink-0 gap-3">
                              {renderMedicineImage(medicine, "front")}
                              {renderMedicineImage(medicine, "back")}
                            </div>

                            <div className="min-w-0">
                              <h3 className="break-words text-base font-semibold text-gray-900 sm:text-lg">
                                {medicine.medicineName}
                              </h3>

                              <p className="mt-1 text-sm text-gray-500">
                                {medicine.dosage || `${medicine.doseQuantity} tablet(s)`}
                              </p>

                              <p className="mt-1 text-xs font-medium text-red-600">
                                {medicine.foodTiming === "before_food"
                                  ? "Before Food"
                                  : medicine.foodTiming === "after_food"
                                    ? "After Food"
                                    : ""}
                              </p>

                              <p className="mt-1 text-xs text-gray-500">
                                Stock: {medicine.quantity}
                              </p>
                            </div>
                          </div>

                          <button
                            onClick={() => markTaken(medicine)}
                            disabled={
                              isTaken ||
                              isConfirming ||
                              medicine.quantity < medicine.doseQuantity
                            }
                            className="flex w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-gray-400 sm:w-auto sm:px-5 sm:text-base"
                          >
                            {isConfirming ? (
                              <>
                                <LoaderCircle
                                  size={20}
                                  className="animate-spin"
                                />
                                Confirming...
                              </>
                            ) : (
                              <>
                                <CheckCircle size={20} />

                                {isTaken
                                  ? "Taken"
                                  : medicine.quantity < medicine.doseQuantity
                                    ? "Insufficient Stock"
                                    : "Mark as Taken"}
                              </>
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>

      {selectedImage && (
        <div
          onClick={() => setSelectedImage("")}
          className="fixed inset-0 z-50 flex cursor-pointer items-center justify-center bg-black/80 p-4"
        >
          <button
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

export default PatientDashboard;
