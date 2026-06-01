import { useForm } from "react-hook-form";
import { hotelTypes, hotelFacilities } from "../../config/hotel-options-config";
import { HotelType } from "../../shared/type";
import { useEffect, useState } from "react";
import { FaUpload, FaTimes, FaLink } from "react-icons/fa";

export type HotelFormData = {
  name: string;
  city: string;
  country: string;
  description: string;
  type: string;
  pricePerNight: number;
  starRating: number;
  facilities: string[];
  adultCount: number;
  childCount: number;
  imageUrls: string[];
  imageFiles: FileList;
};

type Props = {
  hotel?: HotelType;
  onSave: (data: FormData) => void;
  isLoading: boolean;
};

const ManageHotelForm = ({ hotel, onSave, isLoading }: Props) => {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<HotelFormData>({
    defaultValues: hotel
      ? {
          name: hotel.name,
          city: hotel.city,
          country: hotel.country,
          description: hotel.description,
          type: hotel.type,
          pricePerNight: hotel.pricePerNight,
          starRating: hotel.starRating,
          facilities: hotel.facilities,
          adultCount: hotel.adultCount,
          childCount: hotel.childCount,
        }
      : { adultCount: 1, childCount: 0, starRating: 3 },
  });

  const [imageUrlInput, setImageUrlInput] = useState("");
  const [manualUrls, setManualUrls] = useState<string[]>(hotel?.imageUrls || []);
  const [previewFiles, setPreviewFiles] = useState<string[]>([]);

  const type = watch("type");
  const facilities = watch("facilities") || [];

  const onSubmit = (data: HotelFormData) => {
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("city", data.city);
    formData.append("country", data.country);
    formData.append("description", data.description);
    formData.append("type", data.type);
    formData.append("pricePerNight", data.pricePerNight.toString());
    formData.append("starRating", data.starRating.toString());
    formData.append("adultCount", data.adultCount.toString());
    formData.append("childCount", data.childCount.toString());

    data.facilities?.forEach((f) => formData.append("facilities", f));
    manualUrls.forEach((url) => formData.append("imageUrls", url));

    if (data.imageFiles) {
      Array.from(data.imageFiles).forEach((file) => formData.append("imageFiles", file));
    }

    onSave(formData);
  };

  const addUrl = () => {
    if (imageUrlInput.trim()) {
      setManualUrls([...manualUrls, imageUrlInput.trim()]);
      setImageUrlInput("");
    }
  };

  const removeUrl = (idx: number) => setManualUrls(manualUrls.filter((_, i) => i !== idx));

  const toggleFacility = (f: string) => {
    const current = facilities;
    if (current.includes(f)) {
      setValue("facilities", current.filter((x) => x !== f));
    } else {
      setValue("facilities", [...current, f]);
    }
  };

  const Label = ({ children }: { children: React.ReactNode }) => (
    <label className="block text-sm font-semibold text-gray-700 mb-1">{children}</label>
  );
  const ErrorMsg = ({ msg }: { msg?: string }) =>
    msg ? <p className="text-red-500 text-xs mt-1">{msg}</p> : null;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      {/* Basic Details */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h2 className="font-bold text-gray-900 text-lg mb-5">Basic Information</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <Label>Hotel Name *</Label>
            <input {...register("name", { required: "Hotel name is required" })}
              placeholder="e.g. Grand Palace Hotel" className="input-field" />
            <ErrorMsg msg={errors.name?.message} />
          </div>
          <div>
            <Label>City *</Label>
            <input {...register("city", { required: "City is required" })}
              placeholder="e.g. London" className="input-field" />
            <ErrorMsg msg={errors.city?.message} />
          </div>
          <div>
            <Label>Country *</Label>
            <input {...register("country", { required: "Country is required" })}
              placeholder="e.g. United Kingdom" className="input-field" />
            <ErrorMsg msg={errors.country?.message} />
          </div>
          <div className="sm:col-span-2">
            <Label>Description *</Label>
            <textarea {...register("description", { required: "Description is required" })}
              rows={4} placeholder="Describe your hotel..." className="input-field resize-none" />
            <ErrorMsg msg={errors.description?.message} />
          </div>
        </div>
      </div>

      {/* Type */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h2 className="font-bold text-gray-900 text-lg mb-5">Hotel Type *</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
          {hotelTypes.map((t) => (
            <label key={t} className={`cursor-pointer border-2 rounded-xl p-3 text-sm text-center font-medium transition-colors ${type === t ? "border-blue-500 bg-blue-50 text-blue-700" : "border-gray-200 text-gray-600 hover:border-blue-300"}`}>
              <input type="radio" value={t} {...register("type", { required: "Please select a type" })} className="sr-only" />
              {t}
            </label>
          ))}
        </div>
        <ErrorMsg msg={errors.type?.message} />
      </div>

      {/* Pricing & Capacity */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h2 className="font-bold text-gray-900 text-lg mb-5">Pricing & Capacity</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div>
            <Label>Price per Night ($) *</Label>
            <input type="number" min={1} {...register("pricePerNight", { required: "Price is required", min: { value: 1, message: "Price must be positive" } })}
              className="input-field" placeholder="150" />
            <ErrorMsg msg={errors.pricePerNight?.message} />
          </div>
          <div>
            <Label>Star Rating *</Label>
            <select {...register("starRating", { required: true })} className="input-field">
              {[1, 2, 3, 4, 5].map((s) => (
                <option key={s} value={s}>{"★".repeat(s)} {s} Star{s > 1 ? "s" : ""}</option>
              ))}
            </select>
          </div>
          <div>
            <Label>Adult Capacity *</Label>
            <input type="number" min={1} {...register("adultCount", { required: true, min: 1 })}
              className="input-field" />
          </div>
          <div>
            <Label>Child Capacity</Label>
            <input type="number" min={0} {...register("childCount", { required: true, min: 0 })}
              className="input-field" />
          </div>
        </div>
      </div>

      {/* Facilities */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h2 className="font-bold text-gray-900 text-lg mb-5">Facilities & Amenities</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
          {hotelFacilities.map((f) => (
            <label key={f} className={`cursor-pointer border rounded-xl px-3 py-2 text-sm flex items-center gap-2 transition-colors ${facilities.includes(f) ? "border-blue-500 bg-blue-50 text-blue-700" : "border-gray-200 text-gray-600 hover:border-blue-300"}`}>
              <input type="checkbox" checked={facilities.includes(f)} onChange={() => toggleFacility(f)} className="w-4 h-4 text-blue-600 rounded" />
              {f}
            </label>
          ))}
        </div>
      </div>

      {/* Images */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h2 className="font-bold text-gray-900 text-lg mb-5">Hotel Images</h2>

        {/* File upload */}
        <div>
          <Label>Upload Images</Label>
          <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-colors">
            <FaUpload className="text-2xl text-gray-400 mb-2" />
            <span className="text-sm text-gray-500">Click to upload images (max 5MB each)</span>
            <input type="file" multiple accept="image/*" {...register("imageFiles")}
              className="sr-only"
              onChange={(e) => {
                if (e.target.files) {
                  const previews = Array.from(e.target.files).map((f) => URL.createObjectURL(f));
                  setPreviewFiles(previews);
                }
              }} />
          </label>
          {previewFiles.length > 0 && (
            <div className="flex gap-2 mt-3 flex-wrap">
              {previewFiles.map((url, i) => (
                <img key={i} src={url} alt={`preview-${i}`} className="w-20 h-16 object-cover rounded-lg border" />
              ))}
            </div>
          )}
        </div>

        {/* URL input */}
        <div className="mt-4">
          <Label>Or Add Image URLs</Label>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <FaLink className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
              <input type="url" value={imageUrlInput} onChange={(e) => setImageUrlInput(e.target.value)}
                placeholder="https://example.com/image.jpg"
                className="input-field pl-9"
                onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addUrl())} />
            </div>
            <button type="button" onClick={addUrl} className="btn-secondary px-4">Add</button>
          </div>
        </div>

        {/* Existing / added URLs */}
        {manualUrls.length > 0 && (
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
            {manualUrls.map((url, i) => (
              <div key={i} className="relative group">
                <img src={url} alt={`img-${i}`}
                  className="w-full h-24 object-cover rounded-xl border"
                  onError={(e) => { (e.currentTarget as HTMLImageElement).src = "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=300"; }} />
                <button type="button" onClick={() => removeUrl(i)}
                  className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                  <FaTimes />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="flex justify-end gap-3">
        <button type="button" onClick={() => window.history.back()} className="btn-secondary">Cancel</button>
        <button type="submit" disabled={isLoading} className="btn-primary px-8">
          {isLoading ? "Saving..." : hotel ? "Update Hotel" : "Add Hotel"}
        </button>
      </div>
    </form>
  );
};

export default ManageHotelForm;
