import React from "react";

interface SuggestionsProps {
  activeIndex: number;
  data: string[] | [];
  onSelect: (val: string) => void;
}

const Suggestions = ({ activeIndex, data, onSelect }: SuggestionsProps) => {
  console.log("suggestions---", data);
  return (
    <div className="items-start flex flex-col border border-violet-400 rounded-lg w-full">
      {data.map((d, index) => (
        <button
          key={`${d}-${index}`}
          onClick={() => onSelect(d)}
          className={`text-left cursor-pointer px-3 py-2 w-full ${activeIndex === index ? "bg-gray-200" : ""}`}
        >
          {d}
        </button>
      ))}
    </div>
  );
};

export default Suggestions;
