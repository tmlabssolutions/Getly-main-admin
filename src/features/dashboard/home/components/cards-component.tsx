import { useMemo, useState } from "react";
import { dummyCards } from "@/utils/dummy";
import PhysicalCard from "./physical-card";
import Button from "@/shared/ui/Button";

import { useHomeModal } from "../hooks/useHomeModal";

export const CardsComponent = () => {
  const [focused, setFocused] = useState(0);
  const cards = dummyCards;
  const { cardActivationModal } = useHomeModal();

  const currentCard = useMemo(() => {
    return dummyCards[focused];
  }, [focused]);

  const handlePrev = () => {
    setFocused((prev) => (prev > 0 ? prev - 1 : cards.length - 1));
  };
  const handleNext = () => {
    setFocused((prev) => (prev < cards.length - 1 ? prev + 1 : 0));
  };

  return (
    <div
      className="w-full flex flex-col min-h-[70vh] mt-5 p-8 gap-10 relative overflow-hidden"
      style={{ backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)" }}
    >
      {/* Decorative accent */}
      <div className="absolute right-8 top-8 opacity-10 pointer-events-none select-none">
        <svg
          width="80"
          height="80"
          viewBox="0 0 80 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="40" cy="40" r="40" fill="url(#paint0_radial_1_1)" />
          <defs>
            <radialGradient
              id="paint0_radial_1_1"
              cx="0"
              cy="0"
              r="1"
              gradientTransform="translate(40 40) scale(40)"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#0367FC" />
              <stop offset="1" stopColor="#F7C148" />
            </radialGradient>
          </defs>
        </svg>
      </div>
      <div className="flex flex-col">
        <span className="text-2xl font-bold text-[var(--primary-deep)]">
          User Cards
        </span>
        <span className="text-md text-[var(--text-subtle)]">
          Here are all the user's cards
        </span>
      </div>
      <div className="flex w-full justify-between ">
        <div className="relative flex items-center w-[50%] justify-center mt-10 min-h-[260px]">
          {cards.map((card, idx) => {
            const offset = idx - focused;
            let style = "absolute left-1/2 top-0 transition-all duration-300 ";
            let z = 10 - Math.abs(offset);
            if (offset === 0) {
              style += "-translate-x-[60%] scale-100 opacity-100 z-20 ";
            } else if (offset < 0) {
              style += `-translate-x-[90%] rotate-[-30deg] scale-90 opacity-60 z-[${z}]`;
            } else {
              style += `translate-x-[-10%] top-[15px] rotate-[30deg] scale-90 opacity-60 z-[${z}]`;
            }
            return (
              <div
                key={idx}
                className={style}
                style={{
                  pointerEvents: offset === 0 ? "auto" : "none",
                  width: 320,
                }}
              >
                <PhysicalCard cardData={card} />
              </div>
            );
          })}
          {/* Navigation arrows */}
          <div className="flex w-full absolute top-[200px] h-fit justify-between items-center">
            <button
              onClick={handlePrev}
              className="left-0 shadow-sm shadow-black -translate-y-1/2 bg-white/80 rounded-full p-2 hover:bg-white z-30"
              aria-label="Previous"
            >
              &#8592;
            </button>
            <button
              onClick={handleNext}
              className="right-0 shadow-sm shadow-black -translate-y-1/2 bg-white/80 rounded-full p-2 hover:bg-white z-30"
              aria-label="Next"
            >
              &#8594;
            </button>
          </div>
        </div>
        {/* Current Card details */}
        <div className="w-[45%] flex flex-col justify-center pl-10">
          <div className="bg-gradient-to-r from-[var(--primary-subtle)]/40 to-transparent border-l-4 border-[var(--primary)] p-8 flex flex-col gap-6 max-w-md">
            {/* Card Order Section */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="font-bold text-[var(--primary-deep)] text-lg">
                  Card Order
                </span>
              </div>
              <div className="flex flex-col gap-1 ml-2">
                <div className="flex gap-2 text-sm">
                  <span className="text-gray-500 w-32">Order ID:</span>
                  <span className="font-semibold text-gray-700">
                    ORD-2024-001
                  </span>
                </div>
                <div className="flex gap-2 text-sm">
                  <span className="text-gray-500 w-32">Pick up location:</span>
                  <span className="font-semibold text-gray-700">
                    Lagos HQ Branch
                  </span>
                </div>
                <div className="flex gap-2 text-sm">
                  <span className="text-gray-500 w-32">Order date:</span>
                  <span className="font-semibold text-gray-700">
                    2024-06-01
                  </span>
                </div>
              </div>
            </div>
            {/* Wallet Status Section */}
            <div className="flex items-center gap-2">
              <span className="font-bold text-[var(--primary-deep)] text-lg">
                Wallet Status:
              </span>
              <span className="ml-2 px-3 py-1 rounded-full bg-gray-200 text-gray-700 font-semibold text-xs">
                Inactive
              </span>
            </div>
            {/* Card Status Section */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <span className="font-bold text-[var(--primary-deep)] text-lg">
                  Card Status:
                </span>
                <span className="ml-2 px-3 py-1 rounded-full bg-green-100 text-green-700 font-semibold text-xs">
                  Active
                </span>
              </div>
              <Button onClick={cardActivationModal}>Activate Card</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
