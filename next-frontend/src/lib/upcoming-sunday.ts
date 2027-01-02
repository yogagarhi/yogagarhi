/**
 * Date of the next live masterclass: every Sunday, 11:00 AM – 1:00 PM IST.
 *
 * Lives in its own module (no "use client") so that both the server page and the
 * client component can call it: the page passes its result down as the value for
 * the first render, which keeps that render identical to the server HTML.
 */
export interface UpcomingSunday {
  fullDate: string;
  shortDate: string;
  ordinalDate: string;
  isoDate: string;
}

// Dynamic Next Sunday Date Calculator (Auto-calculates every week in IST)
export function getUpcomingSunday(): UpcomingSunday {
  const now = new Date();
  // Compute current time in IST (UTC + 5:30)
  const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
  const istNow = new Date(utc + (3600000 * 5.5));

  const currentDay = istNow.getDay(); // 0 is Sunday
  let daysUntilSunday = (7 - currentDay) % 7;

  // If today is Sunday in IST and past 1:00 PM IST (workshop finished), target next Sunday
  const currentISTHour = istNow.getHours();
  const currentISTMinute = istNow.getMinutes();
  if (currentDay === 0 && (currentISTHour > 13 || (currentISTHour === 13 && currentISTMinute >= 0))) {
    daysUntilSunday = 7;
  }

  const targetDate = new Date(istNow.getTime() + daysUntilSunday * 24 * 60 * 60 * 1000);

  const dayNum = targetDate.getDate();
  const suffix = (dayNum % 10 === 1 && dayNum !== 11) ? "st" :
                 (dayNum % 10 === 2 && dayNum !== 12) ? "nd" :
                 (dayNum % 10 === 3 && dayNum !== 13) ? "rd" : "th";

  const monthName = targetDate.toLocaleDateString("en-US", { month: "short" });
  const monthFullName = targetDate.toLocaleDateString("en-US", { month: "long" });
  const year = targetDate.getFullYear();

  const ordinalDate = `Sunday, ${dayNum}${suffix} ${monthName}`;
  const fullDate = `Sunday, ${dayNum}${suffix} ${monthFullName} ${year}`;
  const shortDate = `${dayNum} ${monthName} ${year}`;
  // Local getters, like every other value above: toISOString() gives the day before on a machine set to IST.
  const pad = (n: number) => String(n).padStart(2, "0");
  const isoDate = `${year}-${pad(targetDate.getMonth() + 1)}-${pad(dayNum)}`;

  return { fullDate, shortDate, ordinalDate, isoDate };
}
