import React from 'react'
import styles from './intro.module.css'
import Btn from '../Btn/Btn'
import Image from "next/image";
import intro from './intro.png'
const Intro = () => {
  return (
    <div className={styles.intro}>
        <div className={styles.upper_section}>
            <div className={styles.text_cont}><p>Права РФ A и B в Абхазии с сопровождением — быстро и без стресса</p></div>
            <div className={styles.btn_section}>
                <Btn bgColor='#DFECFF' width='294px' fontSize={14} fontWeight='bold' color='#000000'>Получить консультацию в WhatsApp</Btn>
                <Btn bgColor='#11155C' textColor='#FFFFFF' width='158px' fontSize={14} fontWeight='bold'>Оставить заявку</Btn>
            </div>
        </div>
    <div className={styles.lower_section}>
      <Image
        src={intro}
        alt="Hero"
        priority
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 92vw, 1200px"
        style={{ width: "100%", height: "auto",minWidth: "343px",   }}  // ← тянем по ширине контейнера
      />
    </div>
    </div>
  )
}

export default Intro