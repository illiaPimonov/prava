import React from 'react'
import styles from './price.module.css'
import Btn from '../Btn/Btn'
import Image from "next/image";
import checkmark from './checkmark.svg'
const Price = () => {
  return (
    <div className={styles.price}>
        <div className={styles.upper_section}>
            <p className={styles.captions}>Стоимость и наполнение</p>
            <p className={styles.heading}>Что входит в пакет?</p>
            <p className={styles.paragraph}>Госпошлины, медсправка, дорога и проживание — оплачиваются отдельно.</p>
        </div>
        <div className={styles.lower_section}>
            <div className={styles.card}>
                <div className={styles.card_header}>
                    <p className={styles.card_heading}>Базовый пакет сопровождения</p>
                    <p className={styles.paragraph}>Получение прав в течение двух месяцев</p>
                </div>
                <div>
                    <p className={styles.cost}>50 000 руб.</p>
                </div>
                <div className={styles.wrapper}>
                    <div className={styles.container}><span><Image width={24} height={24} src={checkmark} alt='checkmark'/></span><p>Автошкола в Абхазии</p></div>
                    <div className={styles.container}><span><Image width={24} height={24} src={checkmark} alt='checkmark'/></span><p>Регистрация в Абхазии</p></div>
                    <div className={styles.container}><span><Image width={24} height={24} src={checkmark} alt='checkmark'/></span><p>Подача документов на экзамен</p></div>
                    <div className={styles.container}><span><Image width={24} height={24} src={checkmark} alt='checkmark'/></span><p>Консультации по сдаче теории в РФ и медсправке</p></div>
                    <div className={styles.container}><span><Image width={24} height={24} src={checkmark} alt='checkmark'/></span><p>Чат-поддержка на всём пути</p></div>
                </div>
                <Btn width='100%;max-width: 600px;' height='48px' bgColor='#B6D8FF' fontWeight='bold'>Оставить заявку</Btn>
            </div>
            <div className={styles.card}>
                <div className={styles.card_header}>
                    <p className={styles.card_heading}>Базовый пакет сопровождения</p>
                    <p className={styles.paragraph}>Получение прав в течение двух месяцев</p>
                </div>
                <div>
                    <p className={styles.cost}>от 50 000 руб.</p>
                </div>
                <div className={styles.wrapper}>
                    <div className={styles.container}><span><Image width={24} height={24} src={checkmark} alt='checkmark'/></span><p>Все из плана «Базовое сопровождение»</p></div>
                    <div className={styles.container}><span><Image width={24} height={24} src={checkmark} alt='checkmark'/></span><p>Экспресс-получение</p></div>
                    <div className={styles.container}><span><Image width={24} height={24} src={checkmark} alt='checkmark'/></span><p>Персональный менеджер</p></div>
                </div>
                <div className={styles.btn_cont}>
                    <Btn width='100%;max-width: 600px;' height='48px' bgColor='#11155C' fontWeight='bold' textColor='#FFF'>Оставить заявку</Btn>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Price