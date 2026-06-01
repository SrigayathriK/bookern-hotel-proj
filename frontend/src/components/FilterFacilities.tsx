import { hotelFacilities } from "../config/hotel-options-config";
type Props = { selectedFacilities: string[]; onChange: (f: string[]) => void; };
const FilterFacilities = ({ selectedFacilities, onChange }: Props) => {
  const toggle = (f: string) => {
    onChange(selectedFacilities.includes(f) ? selectedFacilities.filter((x) => x !== f) : [...selectedFacilities, f]);
  };
  return (
    <div>
      <h3 className="font-semibold text-gray-800 mb-3">Facilities</h3>
      <div className="space-y-2 max-h-48 overflow-y-auto">
        {hotelFacilities.map((f) => (
          <label key={f} className="flex items-center gap-2 cursor-pointer group">
            <input type="checkbox" checked={selectedFacilities.includes(f)} onChange={() => toggle(f)}
              className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" />
            <span className="text-sm text-gray-700 group-hover:text-blue-600 transition-colors">{f}</span>
          </label>
        ))}
      </div>
    </div>
  );
};
export default FilterFacilities;
