import confetti from "canvas-confetti";

const createHeartShape = (radius: number) => {
  const points = [];
  const step = 0.01;
  const heartParam = (t: number) => {
    return {
      x: 16 * Math.pow(Math.sin(t), 3),
      y: -(
        13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t)
      ),
    };
  };

  for (let t = 0; t < 2 * Math.PI; t += step) {
    const point = heartParam(t);
    points.push([radius * point.x, radius * point.y]);
  }

  return points;
};

const getRandomColor = () => {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
};

export const fireHeartConfetti = () => {
  const heartRadius = 0.75;
  const heartPoints = createHeartShape(heartRadius);
  const angleStep = (2 * Math.PI) / heartPoints.length;

  const canvas = document.getElementById("my-canvas") as any;

  canvas.confetti =
    canvas.confetti || confetti.create(canvas, { resize: true });

  heartPoints.forEach((point, index) => {
    canvas.confetti({
      particleCount: 1,
      angle: (angleStep * index * 180) / Math.PI,
      origin: {
        x: 0.5 + point[0] / window.innerWidth,
        y: 0.5 - point[1] / window.innerHeight,
      },
      gravity: 10,
      colors: [getRandomColor()],
      spread: 6, // Adjust the angle of dispersion
      startVelocity: 90, // Adjust the initial speed of the particles
    });
  });
};

export const formatUserAddress = (userAddress: string | undefined): string =>
  userAddress ? `${userAddress.slice(0, 5)}...${userAddress.slice(-5)}` : "n/a";

export const formatTransactionHash = (
  transaction: string | undefined
): string =>
  transaction ? `${transaction.slice(0, 5)}...${transaction.slice(-5)}` : "n/a";

export const convertToUnixEpoch = (dateString: string): string => {
  const date = new Date(dateString);

  if (isNaN(date.getTime())) {
    throw new Error("Invalid date format");
  }

  // Convert the date to Unix Epoch time (in seconds)
  return Math.floor(date.getTime() / 1000).toString();
};

export const getCurrentTimeInEpoch = (): string => {
  return Math.floor(Date.now() / 1000).toString();
};

export const getStartTimeForLiveAuction = (): string => {
  return (Math.floor(Date.now() / 1000) - 300).toString();
};

export const getTimeRemaining = (endTime: string): string => {
  const now = Date.now();
  const timeDifference = parseInt(endTime) * 1000 - now; // Convert endTime to milliseconds

  if (timeDifference <= 0) {
    return "Time is up";
  }

  const minutes = Math.floor(timeDifference / (1000 * 60));
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  const remainingHours = hours % 24;
  const remainingMinutes = minutes % 60;

  if (minutes < 1) {
    return "under a minute";
  }

  let result = "";
  if (days > 0) result += `${days} d`;
  if (remainingHours > 0) result += `${result ? ", " : ""}${remainingHours} h`;
  if (remainingMinutes > 0)
    result += `${result ? ", " : ""}${remainingMinutes} m`;

  return result;
};

export const isActivePackage = (endTime: string): boolean => {
  const currentTime = Math.floor(Date.now() / 1000); // Current time in seconds
  return parseInt(endTime) > currentTime;
};

/**
 * Converts an epoch timestamp into local time based on the user's current timezone.
 *
 * @param epochTime - The epoch timestamp in seconds (e.g., 1695600000).
 * @returns A formatted date string in the local timezone (e.g., "2024-11-22 15:30:00").
 *
 * @example
 * ```typescript
 * const localTime = convertEpochToLocalTime(1695600000);
 * console.log(localTime); // Outputs: "2024-11-22 15:30:00" (based on user's local timezone)
 * ```
 */
export const convertEpochToLocalTime = (epochTime: number): string => {
  if (typeof epochTime !== "number" || epochTime < 0) {
    return "Invalid epoch time provided.";
  }

  const date = new Date(epochTime * 1000); // Convert epoch time to milliseconds

  return new Intl.DateTimeFormat("en-US", {
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone, // Detect user's local timezone
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false, // Use 24-hour format
  })
    .format(date)
    .replace(",", "") // Remove any comma added in some locales
    .replace(/(\d{2})\/(\d{2})\/(\d{4})/, "$3-$1-$2"); // Reformat MM/DD/YYYY to YYYY-MM-DD
};

export const formatActivityTime = (time: number): string => {
  let delta = Math.abs(time - Date.now()) / 1000;
  let days = Math.floor(delta / 86400);
  delta -= days * 86400;

  let hours = Math.floor(delta / 3600) % 24;
  delta -= hours * 3600;

  let minutes = Math.floor(delta / 60) % 60;
  delta -= minutes * 60;

  let seconds = delta % 60;

  if (days >= 1) {
    return `${days} d`;
  } else if (hours >= 1) {
    return `${hours} h`;
  } else if (minutes >= 1) {
    return `${minutes} m`;
  } else if (seconds >= 1 && seconds <= 60) {
    return `${Math.floor(seconds)} s`;
  }

  return "";
};

export const daysPassedFromTimestamp = (timestamp: number): number => {
  if (typeof timestamp !== "number" || timestamp < 0) {
    throw new Error(
      "Invalid timestamp. Please provide a valid Unix timestamp in seconds."
    );
  }

  const currentTime = Math.floor(Date.now() / 1000); // Current time in seconds
  const secondsDifference = currentTime - timestamp;

  if (secondsDifference < 0) {
    throw new Error("The provided timestamp is in the future.");
  }

  const secondsInADay = 86400; // 24 * 60 * 60
  return Math.floor(secondsDifference / secondsInADay);
};

export const getDaysSinceTimestamp = (timestamp: number): number => {
  if (timestamp <= 0) {
    return 0;
  }

  const currentTime = Math.floor(Date.now() / 1000); // Current time in seconds
  const secondsDifference = currentTime - timestamp;

  if (secondsDifference < 0) {
    return 0;
  }

  const secondsInADay = 86400; // 24 * 60 * 60
  return Math.floor(secondsDifference / secondsInADay);
};

export const getMonthAndYear = (unixTimestamp: string): string => {
  if (unixTimestamp) {
    const date = new Date(parseInt(unixTimestamp) * 1000); // Convert UNIX timestamp to milliseconds
    const month = date.toLocaleString("en-US", { month: "long" }); // Get full month name
    const year = date.getFullYear(); // Get the year
    return `${month} ${year}`;
  }

  return "-";
};

export const getTimeElapsedPercentage = (
  startTime: number,
  endTime: number
): string => {
  const currentTime = Math.floor(Date.now() / 1000); // Get the current timestamp in milliseconds

  if (currentTime < startTime) {
    return "0%"; // No time has passed yet
  }
  if (currentTime >= endTime) {
    return "100%"; // Time has fully elapsed
  }

  // Calculate the elapsed percentage
  const elapsedTime = currentTime - startTime;
  const totalDuration = endTime - startTime;
  const percentageElapsed = (elapsedTime / totalDuration) * 100;

  return `${percentageElapsed.toFixed(2)}%`; // Return percentage with 2 decimal precision
};

class Formatter {
  formatter = Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 4,
    minimumFractionDigits: 0,
  });

  shortFormatter = Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 2,
    minimumFractionDigits: 0,
  });

  longFormat = Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 10,
    minimumFractionDigits: 0,
  });

  formatNumber = (value: string): string => {
    if (!!value) {
      return this.formatter.format(parseFloat(value));
    } else {
      return "0";
    }
  };

  renderPrice = (value: string): string => {
    if (value) {
      return this.formatter.format(parseFloat(value.split(".")[0]));
    }
    return "110";
  };

  renderLongPrice = (value: string): string => {
    if (value) {
      return this.longFormat.format(parseFloat(value.split(".")[0]));
    }
    return "0";
  };

  renderPriceInShort = (value: string): string => {
    if (value) {
      return this.shortFormatter.format(parseFloat(value.split(".")[0]));
    }
    return "0";
  };

  formatNumberInShort = (value: string): string => {
    if (value) {
      return this.shortFormatter.format(parseFloat(value));
    } else {
      return "0";
    }
  };
}

export const formatter = new Formatter();

export const resolveIPFSToGateway = (ipfsURI: string): string => {
  if (ipfsURI.startsWith("ipfs://")) {
    return ipfsURI.replace("ipfs://", "ipfs/");
  }
  return ipfsURI; // Fallback in case the URI is not in ipfs:// format
};

export const getResetTime = (deploymentTime: string, currentDay: string) => {
  if (deploymentTime === "0") {
    return {
      totalSeconds: "0",
      formatted: {
        hours: "0",
        minutes: "0",
        seconds: "0",
      },
    };
  }

  const secondsInDay = 24 * 60 * 60;
  const currentTimestamp = Math.floor(Date.now() / 1000); // Current time in seconds

  // Calculate when the current day started
  const currentDayStartTimestamp =
    parseInt(deploymentTime) + parseInt(currentDay) * secondsInDay;

  // Calculate when the next day starts
  const nextDayStartTimestamp = currentDayStartTimestamp + secondsInDay;

  // Calculate remaining time in seconds
  const remainingSeconds = nextDayStartTimestamp - currentTimestamp;

  // Convert to hours, minutes, seconds
  const hours = Math.floor(remainingSeconds / 3600);
  const minutes = Math.floor((remainingSeconds % 3600) / 60);
  const seconds = remainingSeconds % 60;

  return {
    totalSeconds: remainingSeconds,
    formatted: {
      hours,
      minutes,
      seconds,
    },
  };
};
