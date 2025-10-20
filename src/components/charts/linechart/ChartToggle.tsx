import { memo, useCallback } from "react";

interface ChartToggleProps {
  activeItems: string[];
  setActiveItems: React.Dispatch<React.SetStateAction<string[]>>;
  items: Array<{ name: string; key: string }>;
  className?: string;
}

const ChartToggle = memo(function ChartToggle({
  activeItems,
  setActiveItems,
  items,
  className = "",
}: ChartToggleProps) {
  const toggleItem = useCallback(
    (item: string) => {
      setActiveItems((prev: string[]): string[] =>
        prev.includes(item) ? prev.filter((d) => d !== item) : [...prev, item]
      );
    },
    [setActiveItems]
  );

  return (
    <div className={`mb-4 space-y-2 ${className}`}>
      <div className="flex flex-wrap gap-4">
        {items.map(({ name, key }) => (
          <div key={key} className="flex items-center space-x-2">
            <input
              type="checkbox"
              id={key}
              checked={activeItems.includes(name)}
              onChange={() => toggleItem(name)}
              className="rounded"
            />
            <label htmlFor={key} className="text-sm">
              {name}
            </label>
          </div>
        ))}
      </div>
    </div>
  );
});

export default ChartToggle;
