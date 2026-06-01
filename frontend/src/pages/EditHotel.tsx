import { useMutation, useQuery, useQueryClient } from "react-query";
import { useNavigate, useParams } from "react-router-dom";
import { fetchMyHotelById, updateHotel } from "../api/hotel";
import { useAppContext } from "../context/AppContext";
import ManageHotelForm from "../forms/ManageHotelForm/ManageHotelForm";

const EditHotel = () => {
  const { hotelId } = useParams<{ hotelId: string }>();
  const navigate = useNavigate();
  const { showToast } = useAppContext();
  const queryClient = useQueryClient();

  const { data: hotel, isLoading: fetching } = useQuery(
    ["fetchMyHotelById", hotelId],
    () => fetchMyHotelById(hotelId!),
    { enabled: !!hotelId }
  );

  const { mutate, isLoading: saving } = useMutation(
    (data: FormData) => updateHotel(hotelId!, data),
    {
      onSuccess: () => {
        queryClient.invalidateQueries("fetchAllHotels");
        queryClient.invalidateQueries("fetchMyHotels");
        queryClient.invalidateQueries(["fetchMyHotelById", hotelId]);
        showToast({ message: "Hotel updated successfully!", type: "SUCCESS" });
        navigate("/my-hotels");
      },
      onError: (err: Error) => {
        showToast({ message: err.message || "Failed to update hotel", type: "ERROR" });
      },
    }
  );

  if (fetching) return (
    <div className="space-y-4 max-w-4xl mx-auto animate-pulse">
      {[1, 2, 3].map((i) => <div key={i} className="h-32 bg-gray-200 rounded-xl" />)}
    </div>
  );

  if (!hotel) return (
    <div className="text-center py-12">
      <p className="text-gray-500">Hotel not found.</p>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Edit Hotel</h1>
        <p className="text-gray-500 text-sm mt-1">Update your hotel details</p>
      </div>
      <ManageHotelForm hotel={hotel} onSave={(data) => mutate(data)} isLoading={saving} />
    </div>
  );
};

export default EditHotel;
