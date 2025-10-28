import Header from "@/components/Header/Header";
import styles from "./page.module.css";
import Intro from "@/components/Intro/Intro";
import { Advantages } from "@/components/Advantages/Advantages";
import Features from "@/components/Features/Features";
import Price from "@/components/Price/Price";
import Reviews from "@/components/Reviews/Reviews";
import Questions from "@/components/Questions/Questions";
import MQuestions from "@/components/MQuestions/MQuestions";
import Footer from "@/components/Footer/Footer";

function Section({ id, color }: { id: string; color: string }) {
  return (
    <section id={id} className={styles.section} style={{ background: color }}>
      <div className={styles.sectionInner}>
        <h2 className={styles.sectionTitle}>{id.replace("#", "")}</h2>
        <p className={styles.sectionText}>Контент секции. Скроль — меню едет вниз.</p>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main className={styles.main}>
        <div className={styles.wrapper}>
          <Intro/>
          <Advantages/>
          <Features/>
          <Price/>
          <Reviews/>
          <Questions/>
          <MQuestions/>
          <Footer/>
        </div>
      </main>
    </>
  );
}
