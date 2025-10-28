import React from 'react'
import styles from './advantages.module.css'
import Image from "next/image";
import time from './icons/time.svg'
import moto from './icons/moto.svg'
import ab from './icons/ab.svg'
import book from './icons/book.svg'
import abkhaz from './abkhaz.png'
export const Advantages = () => {
  return (
    <div className={styles.advantages}>
        <div className={styles.top_section}>
            <p className={styles.advantages_text}>Преимущества</p>
            <p className={styles.heading}>Почему это удобно</p>
            <p className={styles.paragraph}>Актуально в случае отсутствия водительского удостоверения Российской Федерации.</p>
        </div>
        <div className={styles.bottom_section}>
            <div className={styles.card}>
                <Image src={time} alt="time"/>
                <p className={styles.heading_card}>Просто и быстро</p>
                <p className={styles.paragraph}>Обучение и регистрация в Абхазии, есть опция экспресс-получения.</p>   
            </div>
            <div className={styles.card}>
                <Image src={ab} alt="ab"/>
                <p className={styles.heading_card}>Две категории сразу</p>
                <p className={styles.paragraph}>Получение категорий А и В в одном процессе.</p>   
            </div>
            <div className={styles.card}>
                <Image src={moto} alt="moto"/>
                <p className={styles.heading_card}>Открытие сезона</p>
                <p className={styles.paragraph}>Получите категорию A зимой или весной и сразу на мотоцикл.</p>   
            </div>
            <div className={styles.card}>
                <Image src={book} alt="book"/>
                <p className={styles.heading_card}>В РФ только теория</p>
                <p className={styles.paragraph}>Никакой практики. Понадобится только медсправка.</p>   
            </div>
        </div>
    <Image
        src={abkhaz}
        alt="Пейзаж Абхазии"
        priority
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 92vw, 1200px"
        style={{ width: "100%", height: "auto"}}
      />
    </div>
  )
}
