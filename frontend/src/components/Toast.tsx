import { useEffect } from "react";
import { FaCheckCircle, FaExclamationCircle, FaInfoCircle, FaTimes } from "react-icons/fa";
import { useAppContext } from "../context/AppContext";

const Toast = () => {
  const { toast, dismissToast } = useAppContext();

  if (!toast) return null;

  const config = {
    SUCCESS: {
      bg: "bg-green-500",
      icon: <FaCheckCircle className="text-white text-xl" />,
    },
    ERROR: {
      bg: "bg-red-500",
      icon: <FaExclamationCircle className="text-white text-xl" />,
    },
    INFO: {
      bg: "bg-blue-500",
      icon: <FaInfoCircle className="text-white text-xl" />,
    },
  };

  const { bg, icon } = config[toast.type];

  return (
    <div
      className={`fixed top-4 right-4 z-50 flex items-center gap-3 ${bg} text-white px-5 py-4 rounded-lg shadow-xl max-w-sm`}
      style={{ animation: "slideIn 0.3s ease-out" }}
    >
      {icon}
      <span className="flex-1 font-medium">{toast.message}</span>
      <button onClick={dismissToast} className="hover:opacity-75 transition-opacity">
        <FaTimes />
      </button>
      <style>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(100%); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </div>
  );
};

export default Toast;
