type Props = { maxPrice?: number; onChange: (price?: number) => void; };
const FilterPrice = ({ maxPrice, onChange }: Props) => {
  return (
    <div>
      <h3 className="font-semibold text-gray-800 mb-3">Max Price / Night</h3>
      <select
        value={maxPrice || ""}
        onChange={(e) => onChange(e.target.value ? parseInt(e.target.value) : undefined)}
        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">Any price</option>
        {[50, 100, 150, 200, 300, 500, 1000].map((p) => (
          <option key={p} value={p}>Up to ${p}</option>
        ))}
      </select>
    </div>
  );
};
export default FilterPrice;
