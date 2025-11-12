export const ZODIAC_SIGNS = [
  { name: "Aries", symbol: "♈", dates: "Mar 21 - Apr 19", emoji: "🐏" },
  { name: "Taurus", symbol: "♉", dates: "Apr 20 - May 20", emoji: "🐂" },
  { name: "Gemini", symbol: "♊", dates: "May 21 - Jun 20", emoji: "👯" },
  { name: "Cancer", symbol: "♋", dates: "Jun 21 - Jul 22", emoji: "🦀" },
  { name: "Leo", symbol: "♌", dates: "Jul 23 - Aug 22", emoji: "🦁" },
  { name: "Virgo", symbol: "♍", dates: "Aug 23 - Sep 22", emoji: "👧" },
  { name: "Libra", symbol: "♎", dates: "Sep 23 - Oct 22", emoji: "⚖️" },
  { name: "Scorpio", symbol: "♏", dates: "Oct 23 - Nov 21", emoji: "🦂" },
  { name: "Sagittarius", symbol: "♐", dates: "Nov 22 - Dec 21", emoji: "🏹" },
  { name: "Capricorn", symbol: "♑", dates: "Dec 22 - Jan 19", emoji: "🐐" },
  { name: "Aquarius", symbol: "♒", dates: "Jan 20 - Feb 18", emoji: "🏺" },
  { name: "Pisces", symbol: "♓", dates: "Feb 19 - Mar 20", emoji: "🐟" }
];

export const TIMEFRAMES = ["daily", "weekly", "monthly"] as const;

export type Timeframe = typeof TIMEFRAMES[number];

export type ZodiacSign = typeof ZODIAC_SIGNS[number];
