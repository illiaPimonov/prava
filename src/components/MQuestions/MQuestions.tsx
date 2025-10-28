import React from 'react'
import styles from './mquestions.module.css'
import Btn from '../Btn/Btn'
import Image from "next/image";

const MQuestions = () => {
  return (
    <div className={styles.mquestions}>
        <p className={styles.heading}>Остались вопросы?</p>
        <p className={styles.paragraph}>Свяжитесь с нами в удобной Вам социальной сети.</p>
        <Btn width='100%;max-width: 600px;' height='48px' bgColor='#11155C' textColor='#FFFF' fontWeight='bold'>Связаться<Image src='/arrow.svg' width={10} height={20} alt="arrow" className={styles.btn}></Image></Btn>
    </div>
  )
}

export default MQuestions