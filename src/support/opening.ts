type Opening = {
  index: number;
  day: string;
  openingHour: number;
  openingMinute: number;
  closingHour: number;
  closingMinute: number;
};

const openingHours: Opening[] = [
  {
    index: 0,
    day: "Sun",
    openingHour: 12,
    openingMinute: 0,
    closingHour: 21,
    closingMinute: 0,
  },
  {
    index: 1,
    day: "Mon",
    openingHour: 11,
    openingMinute: 30,
    closingHour: 21,
    closingMinute: 0,
  },
  {
    index: 2,
    day: "Tues",
    openingHour: 11,
    openingMinute: 30,
    closingHour: 21,
    closingMinute: 0,
  },
  {
    index: 3,
    day: "Wed",
    openingHour: 11,
    openingMinute: 30,
    closingHour: 21,
    closingMinute: 0,
  },
  {
    index: 4,
    day: "Thurs",
    openingHour: 11,
    openingMinute: 30,
    closingHour: 21,
    closingMinute: 0,
  },
  {
    index: 5,
    day: "Fri",
    openingHour: 11,
    openingMinute: 30,
    closingHour: 22,
    closingMinute: 0,
  },
  {
    index: 6,
    day: "Sat",
    openingHour: 11,
    openingMinute: 30,
    closingHour: 22,
    closingMinute: 0,
  },
];

// Adds a leading zero to a number if its only one digit and stringifies it
function zeroPad(value: number): string {
  return String(value).padStart(2, "0");
}

/* Checks the current day against opening hour data and 
returns wether or not its open and when the restaurants 
next closing or opening will occur */
export function printOpening(): string {
  // Aquire today's date and opening data
  const currentDate: Date = new Date();
  const weekDayIndex: number = currentDate.getDay();
  const nextDayIndex = weekDayIndex < 6 ? weekDayIndex + 1 : 0; // the index of the next day, which resets to 0 (sunday) if today is saturday

  const currentOpening: Opening | undefined = openingHours.find(
    (opening) => opening.index === weekDayIndex,
  );

  // Produce todays opening and closing time
  const openingDate = new Date();
  const closingDate = new Date();
  if (currentOpening) {
    openingDate.setHours(
      currentOpening.openingHour,
      currentOpening.openingMinute,
    );
    closingDate.setHours(
      currentOpening.closingHour,
      currentOpening.closingMinute,
    );
    // Check if its opened or closed
    if (currentDate < openingDate) {
      // Current time is less than today's opening time
      return (
        "Lokað! Opnar " +
        zeroPad(openingDate.getHours()) +
        ":" +
        zeroPad(openingDate.getMinutes())
      );
    } else if (currentDate >= openingDate && currentDate < closingDate) {
      //   Current time is between today's opening and closing time, the restaurant is open
      return (
        "Opið! Lokar  " +
        zeroPad(closingDate.getHours()) +
        ":" +
        zeroPad(closingDate.getMinutes())
      );
    } else {
      // Current time is greater than today's closing time. Find out the opening time of the next weekday
      const nextDayOpening: Opening | undefined = openingHours.find(
        (openingHour) => openingHour.index === nextDayIndex,
      );
      if (nextDayOpening) {
        return (
          "Lokað! Opnar " +
          zeroPad(nextDayOpening.openingHour) +
          ":" +
          zeroPad(nextDayOpening.openingMinute)
        );
      } else {
        return "Could not find next days opening data";
      }
    }
  } else {
    return "Could not find todays opening data";
  }

  return openingDate.toString() + " " + closingDate.toString();
}
