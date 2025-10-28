import React from 'react'
import styles from './footer.module.css'

const Footer = () => {
  return (
    <div className={styles.footer}>
        <div className={styles.menu}>
            <div className={styles.container}>
                <p>Преимущества</p>
                <p>Как это работает</p>
                <p>Стоимость</p>
                <p>Вопросы</p>
                <p>Контакты</p>
            </div>
        </div>
        <div className={styles.rights}>
            <div className={styles.left}>
                <p className={styles.captions}>© Права в Абхазии</p>
                <p className={styles.captions}>2025</p>
            </div>
            <div>
                <p className={styles.captions}>All Rights Reserved</p>
            </div>
        </div>
    </div>
  )
}

export default Footer