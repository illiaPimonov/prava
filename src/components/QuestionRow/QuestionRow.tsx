"use client";

import { useState } from "react";
import styles from "./questions.module.css";
import Image from "next/image";  
type Props = {
  question: string;
  answer: string;
  defaultOpen?: boolean;
};

export default function QuestionRow({
  question,
  answer,
  defaultOpen = false,
}: Props) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className={styles.q_sec}>
      <div className={styles.left_sect}>
        <p className={styles.heading_md}>{question}</p>
        <div className={styles.test}>
          <div className={`${styles.q_sec_r} ${open ? styles.q_sec_r_open : ""}`}>
            <p className={styles.paragraph}>{answer}</p>
          </div>
        </div>
      </div>
      <div className={styles.testing}>
              <button
          type="button"
          className={styles.q_btn}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
            <Image src='/Icons.svg' width={20} height={20} alt="chevron" className={`${styles.chevronImg} ${open ? styles.chevronOpen : ""}`}></Image>
        </button>
      </div>
    </div>
  );
}