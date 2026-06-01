import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "react-query";
import * as apiClient from "../api/auth";
import { useAppContext } from "../context/AppContext";
import { FaHotel, FaEye, FaEyeSlash } from "react-icons/fa";

const Register = () => {
  const navigate = useNavigate();
  const { showToast } = useAppContext();
  const queryClient = useQueryClient();
  const [showPass, setShowPass] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "", lastName: "", email: "", password: "", city: "", country: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const { mutate, isLoading } = useMutation(apiClient.register, {
    onSuccess: () => {
      queryClient.invalidateQueries("validateToken");
      showToast({ message: "Registration successful! Welcome to Bookern!", type: "SUCCESS" });
      navigate("/");
    },
    onError: (err: Error) => {
      showToast({ message: err.message || "Registration failed", type: "ERROR" });
    },
  });

  const validate = () => {
    const e: Record<string, string> = {};
    if (!formData.firstName.trim()) e.firstName = "First name is required";
    if (!formData.lastName.trim()) e.lastName = "Last name is required";
    if (!formData.email.trim()) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) e.email = "Invalid email format";
    if (!formData.password) e.password = "Password is required";
    else if (formData.password.length < 6) e.password = "Password must be at least 6 characters";
    if (!formData.city.trim()) e.city = "City is required";
    if (!formData.country.trim()) e.country = "Country is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) mutate(formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: "" });
  };

  const Field = ({ name, label, type = "text", placeholder }: { name: string; label: string; type?: string; placeholder?: string }) => (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input
        type={type === "password" ? (showPass ? "text" : "password") : type}
        name={name}
        value={(formData as any)[name]}
        onChange={handleChange}
        placeholder={placeholder}
        className={`input-field ${errors[name] ? "border-red-400 focus:ring-red-400" : ""}`}
      />
      {type === "password" && (
        <button type="button" onClick={() => setShowPass(!showPass)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
          {showPass ? <FaEyeSlash /> : <FaEye />}
        </button>
      )}
      {errors[name] && <p className="text-red-500 text-xs mt-1">{errors[name]}</p>}
    </div>
  );

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-8">
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl mb-4">
            <FaHotel />
            <span className="font-bold">Bookern</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Create Account</h1>
          <p className="text-gray-500 text-sm mt-1">Join thousands of travellers</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
              <input name="firstName" value={formData.firstName} onChange={handleChange}
                placeholder="John" className={`input-field ${errors.firstName ? "border-red-400" : ""}`} />
              {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
              <input name="lastName" value={formData.lastName} onChange={handleChange}
                placeholder="Doe" className={`input-field ${errors.lastName ? "border-red-400" : ""}`} />
              {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange}
              placeholder="john@example.com" className={`input-field ${errors.email ? "border-red-400" : ""}`} />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>

          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input type={showPass ? "text" : "password"} name="password" value={formData.password} onChange={handleChange}
              placeholder="At least 6 characters" className={`input-field pr-10 ${errors.password ? "border-red-400" : ""}`} />
            <button type="button" onClick={() => setShowPass(!showPass)}
              className="absolute right-3 top-[38px] text-gray-400 hover:text-gray-600">
              {showPass ? <FaEyeSlash /> : <FaEye />}
            </button>
            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
              <input name="city" value={formData.city} onChange={handleChange}
                placeholder="New York" className={`input-field ${errors.city ? "border-red-400" : ""}`} />
              {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
              <input name="country" value={formData.country} onChange={handleChange}
                placeholder="USA" className={`input-field ${errors.country ? "border-red-400" : ""}`} />
              {errors.country && <p className="text-red-500 text-xs mt-1">{errors.country}</p>}
            </div>
          </div>

          <button type="submit" disabled={isLoading}
            className="btn-primary w-full mt-2">
            {isLoading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-4">
          Already have an account?{" "}
          <Link to="/sign-in" className="text-blue-600 font-semibold hover:text-blue-700">Sign In</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
