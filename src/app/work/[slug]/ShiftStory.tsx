"use client";

import Image from "next/image";
import { useState } from "react";
import { Arrow } from "@/atelier/Arrow";
import styles from "./shift.module.css";

const shift = [
  {
    time: "07:00",
    action: "Clock in",
    crew: "A driver opens the day’s job on their iPhone and clocks in.",
    office: "The driver appears on the shift list with a start time of 07:00.",
  },
  {
    time: "07:10",
    action: "Van check",
    crew: "The driver spots a cracked mirror and adds a photo to the van check.",
    office: "The fleet manager can see the photo against the right van and arrange a repair.",
  },
  {
    time: "16:00",
    action: "Clock out",
    crew: "The driver clocks out and checks the hours on their timesheet.",
    office: "Payroll can review the day’s hours and include them in the weekly export.",
  },
];

export function ShiftStory({ poster, alt }: { poster: string; alt: string }) {
  const [step, setStep] = useState(0);
  return (
    <section className={styles.shift} aria-labelledby="shift-title">
      <Image src={poster} alt={alt} width={1440} height={900} loading="eager" />
      <div className={styles.panel}>
        <h2 id="shift-title">Follow a <i>shift.</i></h2>
        <div className={styles.steps} role="group" aria-label="Choose a point in the shift">
          {shift.map(({ time, action }, index) => (
            <button key={time} type="button" aria-pressed={step === index} onClick={() => setStep(index)}>
              <time>{time}</time>
              {action}
            </button>
          ))}
        </div>
        <div aria-live="polite" aria-atomic="true" className={styles.example}>
          <dl key={step}>
            <dt>On site</dt>
            <dd>{shift[step].crew}</dd>
            <dt>In the office</dt>
            <dd>{shift[step].office}</dd>
          </dl>
        </div>
        <a href="#screens">See both screens <Arrow angle={90} /></a>
      </div>
    </section>
  );
}
