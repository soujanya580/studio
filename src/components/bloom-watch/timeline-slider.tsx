"use client";

import { Slider } from "@/components/ui/slider";

type TimelineSliderProps = {
  years: number[];
  value: number;
  onValueChange: (year: number) => void;
};

export function TimelineSlider({ years, value, onValueChange }: TimelineSliderProps) {
  const min = 0;
  const max = years.length - 1;
  const currentIndex = years.indexOf(value);

  const handleSliderChange = (newIndexArray: number[]) => {
    onValueChange(years[newIndexArray[0]]);
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex justify-between items-center">
        <span className="text-sm text-muted-foreground font-medium">Timeline</span>
        <span className="text-lg font-bold text-primary font-headline">{value}</span>
      </div>
      <Slider
        min={min}
        max={max}
        step={1}
        value={[currentIndex]}
        onValueChange={handleSliderChange}
      />
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>{years[0]}</span>
        <span>{years[Math.floor(years.length / 2)]}</span>
        <span>{years[years.length - 1]}</span>
      </div>
    </div>
  );
}
