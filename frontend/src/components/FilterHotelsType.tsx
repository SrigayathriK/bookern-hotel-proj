import { hotelTypes } from "../config/hotel-options-config";
type Props = { selectedTypes: string[]; onChange: (t: string[]) => void; };
const FilterHotelsType = ({ selectedTypes, onChange }: Props) => {
  const toggle = (t: string) => {
    onChange(selectedTypes.includes(t) ? selectedTypes.filter((x) => x !== t) : [...selectedTypes, t]);
  };
  return (
    <div>
      <h3 className="font-semibold text-gray-800 mb-3">Hotel Type</h3>
      <div className="space-y-2 max-h-48 overflow-y-auto">
        {hotelTypes.map((t) => (
          <label key={t} className="flex items-center gap-2 cursor-pointer group">
            <input type="checkbox" checked={selectedTypes.includes(t)} onChange={() => toggle(t)}
              className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" />
            <span className="text-sm text-gray-700 group-hover:text-blue-600 transition-colors">{t}</span>
          </label>
        ))}
      </div>
    </div>
  );
};
export default FilterHotelsType;
