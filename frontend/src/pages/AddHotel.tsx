import { useMutation, useQueryClient } from "react-query";
import { useNavigate } from "react-router-dom";
import { createHotel } from "../api/hotel";
import { useAppContext } from "../context/AppContext";
import ManageHotelForm from "../forms/ManageHotelForm/ManageHotelForm";

const AddHotel = () => {
  const navigate = useNavigate();
  const { showToast } = useAppContext();
  const queryClient = useQueryClient();

  const { mutate, isLoading } = useMutation(createHotel, {
    onSuccess: () => {
      queryClient.invalidateQueries("fetchAllHotels");
      queryClient.invalidateQueries("fetchMyHotels");
      showToast({ message: "Hotel added successfully!", type: "SUCCESS" });
      navigate("/my-hotels");
    },
    onError: (err: Error) => {
      showToast({ message: err.message || "Failed to add hotel", type: "ERROR" });
    },
  });

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Add New Hotel</h1>
        <p className="text-gray-500 text-sm mt-1">Fill in the details to list your property</p>
      </div>
      <ManageHotelForm onSave={(data) => mutate(data)} isLoading={isLoading} />
    </div>
  );
};

export default AddHotel;
