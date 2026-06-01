type Props = { selectedStars: string[]; onChange: (s: string[]) => void; };
const FilterRating = ({ selectedStars, onChange }: Props) => {
  const toggle = (s: string) => {
    onChange(selectedStars.includes(s) ? selectedStars.filter((x) => x !== s) : [...selectedStars, s]);
  };
  return (
    <div>
      <h3 className="font-semibold text-gray-800 mb-3">Star Rating</h3>
      <div className="space-y-2">
        {["5","4","3","2","1"].map((s) => (
          <label key={s} className="flex items-center gap-2 cursor-pointer group">
            <input type="checkbox" checked={selectedStars.includes(s)} onChange={() => toggle(s)}
              className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" />
            <span className="text-yellow-400 text-sm">{"★".repeat(parseInt(s))}{"☆".repeat(5 - parseInt(s))}</span>
          </label>
        ))}
      </div>
    </div>
  );
};
export default FilterRating;
