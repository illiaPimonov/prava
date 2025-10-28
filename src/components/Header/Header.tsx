"use client";
import { useParallaxY } from "@/hooks/useParallax";
import styles from "./header.module.css";
import Image from "next/image";
import Btn from "../Btn/Btn";
import { useState } from "react";

export default function Header() {
  const { y, reached } = useParallaxY({ speed: 0.25, maxShift: 20, startAt: 0 });
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen((prev) => !prev);

  return (
    <>
      <div className={styles.header_cont}>
        {/* ====== DESKTOP HEADER ====== */}
        <header
          className={[
            styles.header,
            reached ? styles.reached : styles.initial,
          ].join(" ")}
          style={{ transform: `translate(-50%, ${y}px)` }}
        >
          <nav className={styles.nav}>
            <p className={styles.link}>Преимущества</p>
            <p className={styles.link}>Как это работает</p>
            <p className={styles.link}>Стоимость</p>
            <p className={styles.link}>Вопросы</p>
            <p className={styles.link}>Контакты</p>
          </nav>
        </header>

        {/* ====== DESKTOP LOGO ====== */}
        <main className={styles.main}>
          <Image src="/logo.svg" alt="Логотип" width={117} height={44} priority />
        </main>

        {/* ====== DESKTOP BUTTON ====== */}
        <div className={styles.btn_cont}>
          <Btn
            bgColor="#11155C"
            textColor="#FFFFFF"
            fontSize={14}
            fontWeight="bold"
            width="127px"
          >
            Позвонить
            <Image src="/arrow.svg" width={10} height={20} alt="arrow" />
          </Btn>
        </div>

        {/* ====== MOBILE HEADER ====== */}
                  <div
            className={`${styles.header_mobile} ${
              menuOpen ? styles.no_shadow : ""
            }`}
          >
          <div className={styles.header_mobile_logo}>Права РФ в Абхазии</div>
          <div className={styles.burger} onClick={toggleMenu}>
            <Image
              src={menuOpen ? "/close.svg" : "/burger.svg"}
              alt="menu"
              width={24}
              height={24}
            />
          </div>
        </div>

        {/* ====== MOBILE MENU ====== */}
        <div
          className={`${styles.mobile_menu} ${
            menuOpen ? styles.menu_open : ""
          }`}
        >
          <div className={styles.mobile_cont}>
            <p className={styles.mobile_link}>Преимущества</p>
          </div>
          <div className={styles.mobile_cont}>
            <p className={styles.mobile_link}>Как это работает</p>
          </div>
          <div className={styles.mobile_cont}>
            <p className={styles.mobile_link}>Что входит</p>
          </div>
          <div className={styles.mobile_cont}>
            <p className={styles.mobile_link}>Стоимость</p>
          </div>
          <div className={styles.mobile_cont}>
            <p className={styles.mobile_link}>Вопросы</p>
          </div>
          <div className={styles.mobile_cont}>
            <p className={styles.mobile_link}>Контакты</p>
          </div>
          <Btn
            bgColor="#11155C"
            textColor="#FFFFFF"
            fontSize={14}
            fontWeight="bold"
            width="166px"
            height="47px"
          >
            Оставить заявку
            <Image src="/arrow.svg" width={10} height={20} alt="arrow" />
          </Btn>
        </div>
      </div>
    </>
  );
}
