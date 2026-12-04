"use client";

import { useState } from "react";

interface DayScheduleItem {
  time: string;
  activity: string;
}

interface DaySchedule {
  dayNumber: number;
  dayLabel: string;
  title: string;
  items: DayScheduleItem[];
}

interface RetreatScheduleTabsProps {
  daySchedules: DaySchedule[];
  durationDays: number;
  isEn: boolean;
  dayTabPrefix: string;
  dayTabSuffix: string;
  dayOfPrefix: string;
  dayOfConnector: string;
}

export default function RetreatScheduleTabs({
  daySchedules,
  durationDays,
  isEn,
  dayTabPrefix,
  dayTabSuffix,
  dayOfPrefix,
  dayOfConnector,
}: RetreatScheduleTabsProps) {
  const [activeDayIndex, setActiveDayIndex] = useState(0);
  const current = daySchedules[activeDayIndex];

  return (
    <div>
      {/* Day Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 no-scrollbar">
        {daySchedules.map((day, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setActiveDayIndex(idx)}
            className={`flex-shrink-0 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all ${
              activeDayIndex === idx
                ? "bg-amber-800 text-white shadow-sm"
                : "bg-stone-100 hover:bg-stone-200 text-stone-700"
            }`}
          >
            {isEn ? day.dayLabel : `${dayTabPrefix} ${idx + 1} ${dayTabSuffix}`.trim()}
          </button>
        ))}
      </div>

      {/* Active Day Schedule Content */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white border border-stone-200/90 shadow-sm">
        <div className="flex items-center justify-between border-b border-stone-100 pb-4 mb-6 flex-wrap gap-2">
          <h3 className="font-heading font-bold text-xl text-amber-950">
            {isEn ? current?.dayLabel : `${dayTabPrefix} ${activeDayIndex + 1}`}: {current?.title}
          </h3>
          <span className="text-xs font-semibold uppercase tracking-wider text-amber-800 bg-amber-50 px-3 py-1 rounded-full">
            {isEn ? `Day ${current?.dayNumber} of ${durationDays}` : `${dayOfPrefix} ${current?.dayNumber} ${dayOfConnector} ${durationDays}`}
          </span>
        </div>

        <div className="space-y-4">
          {current?.items.map((item, iIdx) => (
            <div
              key={iIdx}
              className="flex flex-col sm:flex-row sm:items-center gap-3 p-4 rounded-xl bg-stone-50 border border-stone-200/60 hover:border-amber-700/40 transition-colors"
            >
              <div className="sm:w-48 flex-shrink-0">
                <span className="inline-block px-3 py-1 rounded-md bg-white border border-stone-200 text-amber-900 font-mono text-xs font-bold shadow-2xs">
                  {item.time}
                </span>
              </div>
              <div className="text-stone-800 font-medium text-sm sm:text-base">
                {item.activity}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
