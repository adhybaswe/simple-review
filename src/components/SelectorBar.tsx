type Props = {
  selected: string;
  onChange: (value: string) => void;
};

export default function SelectorBar({ selected, onChange }: Props) {
  const options = ["all", "published", "deleted"];

  return (
    <div className="flex gap-2 mb-4">
      {options.map((opt) => (
        <button
          key={opt}
          onClick={() => onChange(opt)}
          className={`px-4 py-2 rounded ${
            selected === opt ? "bg-blue-500 text-white" : "bg-gray-200"
          }`}
        >
          {opt.charAt(0).toUpperCase() + opt.slice(1)}
        </button>
      ))}
    </div>
  );
}
