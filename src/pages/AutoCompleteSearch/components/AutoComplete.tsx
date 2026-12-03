import React, { useMemo, useState } from "react";
import Button from "../../../components/Button";
import Suggestions from "./Suggestions";

const data = ["Mango", "Apple", "Banana", "Grapes", "Orange", "Pineapple"];

const AutoComplete = () => {
  const [inputVal, setInputVal] = useState("");
  const [displayVal, setDisplayVal] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);
  const [hide, setHide] = useState(false);

  const debounce = <TArgs extends unknown[]>(
    fn: (...args: TArgs) => void,
    delay: number,
  ) => {
    let timerId: ReturnType<typeof setTimeout>;
    return function (...args: TArgs) {
      clearTimeout(timerId);
      timerId = setTimeout(() => {
        fn(...args);
      }, delay);
    };
  };
  const setInputValDebounce = useMemo(() => debounce(setInputVal, 500), []);
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputValDebounce(event.target.value);
    setDisplayVal(event.target.value);
    setActiveIndex(-1);
    setHide(false);
  };
  const filterData = useMemo(() => {
    console.log("getting filterdata data...");
    return data.filter((d) => d.toLowerCase().includes(inputVal.toLowerCase()));
  }, [inputVal]);
  const suggestionData = useMemo(() => {
    console.log("getting suggestion data...");
    return [inputVal, ...filterData];
  }, [inputVal, filterData]);
  const onSelect = (val: string) => {
    setInputVal(val);
    setDisplayVal(val);
    setActiveIndex(-1);
    setHide(true);
  };
  const handleKeyUpDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      const nextIndex =
        activeIndex < suggestionData.length - 1 ? activeIndex + 1 : 0;
      setActiveIndex(nextIndex);
      setDisplayVal(suggestionData[nextIndex]);
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      const prevIndex =
        activeIndex > 0 ? activeIndex - 1 : suggestionData.length - 1;
      setActiveIndex(prevIndex);
      setDisplayVal(suggestionData[prevIndex]);
    }
    if (event.key === "Enter" && activeIndex >= 0) {
      event.preventDefault();
      onSelect(suggestionData[activeIndex]);
    }

    if (event.key === "Escape") {
      setDisplayVal(inputVal);
      setActiveIndex(-1);
      setHide(true);
    }
  };

  return (
    <div className="flex flex-col gap-2 max-w-md">
      <div className="relative w-full">
        <input
          value={displayVal}
          onChange={handleChange}
          onKeyDown={handleKeyUpDown}
          className="w-full px-3 py-2 rounded-lg text-base text-black outline-none focus:outline-0 ring-1 ring-violet-400 focus:ring-2"
        />
        <Button
          label={"Click Me"}
          className="absolute top-1/2 -translate-y-1/2 right-2 px-3 py-1 rounded-lg text-base font-medium text-white bg-linear-to-br from-indigo-600 to-purple-400"
          onClick={() => {
            setInputVal("");
            setDisplayVal("");
            setActiveIndex(-1);
            setHide(false);
          }}
        >
          X
        </Button>
      </div>
      {inputVal && suggestionData?.length > 0 && !hide && (
        <Suggestions
          activeIndex={activeIndex}
          data={suggestionData}
          onSelect={onSelect}
        />
      )}
    </div>
  );
};

export default AutoComplete;
