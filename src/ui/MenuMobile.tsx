import React, { useEffect, useState } from "react";

export default function MenuMobile() {
  const [isScrollMenuBar, setIsScrollMenuBar] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrollMenuBar(true);
      } else {
        setIsScrollMenuBar(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <section
        id="menuBar"
        className={
          isScrollMenuBar
            ? "fixed z-50 rounded rounded-lg space-y-1.5 bottom-0 left-0 w-full bg-[var(--primary--color)] shadow-lg py-[16px] px-[24px]"
            : "d-none rounded rounded-lg space-y-1.5 bottom-0 left-0 w-full bg-[var(--primary--color)] shadow-lg py-[16px] px-[24px]"
        }
      >
        <ul className="flex justify-between gap-[8px]">
          <li className="list-menu-mobile py-[16px] px-[8px]">
            {" "}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="18"
              fill="none"
              viewBox="0 0 16 18"
            >
              <path fill="#000" d="M0 18V6l8-6 8 6v12h-6v-7H6v7z" />
            </svg>
            <span>Home</span>
          </li>
          <li className="list-menu-mobile py-[16px] px-[8px]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="24"
              fill="none"
              viewBox="0 0 18 24"
            >
              <path
                fill="#655d51"
                d="M2 20q-.824 0-1.412-.587A1.93 1.93 0 0 1 0 18V4q0-.824.588-1.412A1.93 1.93 0 0 1 2 2h1V0h2v2h8V0h2v2h1q.824 0 1.413.587Q18 3.176 18 4v14q0 .824-.587 1.413A1.93 1.93 0 0 1 16 20zm0-2h14V8H2zM2 6h14V4H2zm0 0V4z"
              />
            </svg>
            <span>Booking</span>
          </li>
          <li className="list-menu-mobile py-[16px] px-[8px]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="19"
              height="18"
              fill="none"
              viewBox="0 0 19 18"
            >
              <path
                fill="#655d51"
                d="M4 17.988q-1.125 0-2.225-.55T0 15.988q.65 0 1.325-.512Q2 14.963 2 13.988q0-1.25.875-2.125A2.9 2.9 0 0 1 5 10.988q1.25 0 2.125.875T8 13.988q0 1.65-1.175 2.825T4 17.988m0-2q.824 0 1.412-.588Q6 14.814 6 13.988a.97.97 0 0 0-.287-.713.97.97 0 0 0-.713-.287.97.97 0 0 0-.713.287.97.97 0 0 0-.287.713q0 .575-.138 1.05a4.7 4.7 0 0 1-.362.9.7.7 0 0 0 .25.05zm5.75-4L7 9.238l8.95-8.95a.98.98 0 0 1 .688-.287.93.93 0 0 1 .712.287l1.35 1.35q.3.3.3.7t-.3.7z"
              />
            </svg>
            <span>Services</span>
          </li>
          <li className="list-menu-mobile py-[16px] px-[8px]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="none"
              viewBox="0 0 16 16"
            >
              <path
                fill="#655d51"
                d="M8 8Q6.35 8 5.175 6.825T4 4t1.175-2.825T8 0t2.825 1.175T12 4t-1.175 2.825T8 8m-8 8v-2.8q0-.85.438-1.562.437-.713 1.162-1.088a15 15 0 0 1 3.15-1.163A13.8 13.8 0 0 1 8 9q1.65 0 3.25.387 1.6.388 3.15 1.163.724.375 1.162 1.087Q16 12.35 16 13.2V16zm2-2h12v-.8a.973.973 0 0 0-.5-.85q-1.35-.675-2.725-1.012a11.6 11.6 0 0 0-5.55 0Q3.85 11.675 2.5 12.35a.97.97 0 0 0-.5.85zm6-8q.825 0 1.412-.588Q10 4.826 10 4q0-.824-.588-1.412A1.93 1.93 0 0 0 8 2q-.824 0-1.412.587A1.93 1.93 0 0 0 6 4q0 .824.588 1.412Q7.175 6 8 6"
              />
            </svg>
            <span>Profile</span>
          </li>
        </ul>
      </section>
    </>
  );
}
