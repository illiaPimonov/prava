"use client"
import React from 'react'
import styles from './reviews.module.css'
import ReviewMarquee from '../ReviewMarquee/ReviewMarquee'

const Reviews = () => {
  return (
    <div className={styles.reviews}>
        <div className={styles.header}>
            <p className={styles.captions}>Отзывы</p>
            <p className={styles.heading}>Что о нас говорят</p>
        </div>
        <ReviewMarquee/>
    </div>
  )
}

export default Reviews