import { Snowflake } from "lucide-react";
import { SantaPoses } from "./SantaPoses";

const SNOWFLAKES = [
  { left: 3, delay: -4, duration: 17, size: 15 },
  { left: 9, delay: -12, duration: 23, size: 11 },
  { left: 16, delay: -7, duration: 20, size: 18 },
  { left: 24, delay: -17, duration: 25, size: 12 },
  { left: 33, delay: -2, duration: 22, size: 14 },
  { left: 42, delay: -14, duration: 19, size: 10 },
  { left: 51, delay: -9, duration: 26, size: 16 },
  { left: 60, delay: -20, duration: 24, size: 12 },
  { left: 68, delay: -5, duration: 21, size: 17 },
  { left: 76, delay: -15, duration: 27, size: 11 },
  { left: 84, delay: -8, duration: 18, size: 14 },
  { left: 91, delay: -19, duration: 24, size: 18 },
  { left: 97, delay: -11, duration: 20, size: 12 },
];

const BULBS = [8, 20, 32, 44, 56, 68, 80, 92];

export function ChristmasDecor() {
  return (
    <><SantaPoses /><div className="pointer-events-none fixed inset-0 z-[45] overflow-hidden" aria-hidden="true">
      <div className="christmas-light-string">
        {BULBS.map((left, index) => (
          <span
            key={left}
            className={`christmas-bulb christmas-bulb-${(index % 3) + 1}`}
            style={{ left: `${left}%`, animationDelay: `${index * -0.35}s` }}
          />
        ))}
      </div>
      <div className="christmas-snow">
        {SNOWFLAKES.map((flake) => (
          <Snowflake
            key={flake.left}
            className="christmas-snowflake"
            style={{
              left: `${flake.left}%`,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              animationDelay: `${flake.delay}s`,
              animationDuration: `${flake.duration}s`,
            }}
          />
        ))}
      </div>
    </div></>
  );
}
