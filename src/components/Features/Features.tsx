import React from 'react'
import styles from './features.module.css'
import Image from "next/image";
import feature from './feature.png'
import Btn from '../Btn/Btn';
const Features = () => {
  return (
    <div className={styles.features}>
      <div className={styles.left_section}>
        <p className={styles.heading}>Как это работает</p>
        <p className={styles.paragraph}>В Российской Федерации необходимо сдать теоретический экзамен и предоставить медицинскую справку; обмен или признание осуществляется в установленном порядке.</p>
        <div className={styles.punkts}>
          <div className={styles.punkt}>
            <span className={styles.num}>01</span><p className={styles.text}>Онлайн-консультация и проверка условий</p>
          </div>
          <div className={styles.punkt}><span className={styles.num}>02</span>Договор и предоплата</div>
          <div className={styles.punkt_bg}><div className={styles.inner_cont}><span className={styles.num}>03</span>Автошкола в Абхазии</div><p className={styles.inner_text}>Зачисление, теория и практика по местным требованиям.</p></div>
          <div className={styles.punkt_bg}><div className={styles.inner_cont}><span className={styles.num}>04</span>Регистрация в Абхазии </div><p className={styles.inner_text}>Оформляем необходимые регистрации для экзамена.</p></div>
          <div className={styles.punkt_bg}><div className={styles.inner_cont}><span className={styles.num}>05</span>Подача документов на экзамен </div><p className={styles.inner_text}>Организация даты, сопровождение.</p></div>
          <div className={styles.punkt}><span className={styles.num}>06</span> Получение ВУ Абхазии</div>
        </div>
        <Btn width='228px' height='48px' bgColor='#B6D8FF' fontWeight='bold'>Задать вопрос в WhatsApp</Btn>
      </div>
      <div className={styles.right_section}>
        <Image src={feature} alt='feature'  priority
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 92vw, 1200px"
        style={{ width: "100%", height: "auto" }}/>
      </div>
    </div>
  )
}

export default Features