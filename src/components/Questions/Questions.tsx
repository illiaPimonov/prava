// components/Questions.tsx
import styles from './questions.module.css';
import Btn from '../Btn/Btn';
import QuestionRow from '../QuestionRow/QuestionRow';

const data = [
  {
    q: 'Точно ли в РФ только теория?',
    a: 'Да, при действующих правилах обмена и при наличии ВУ Абхазии; практический экзамен не требуется. Нужна медсправка.',
  },
  { q: 'Зимой реально?', a: 'Да. Это плюс для мотоциклистов — открыть сезон раньше.' },
  { q: 'Кому не подходит услуга?', a: '...' },
  { q: 'Сколько времени занимает?', a: '...' },
  { q: 'Можно только категорию A?', a: '...' },
];

const Questions = () => {
  return (
    <div className={styles.questions}>
      <div className={styles.upper_section}>
        <p className={styles.heading}>Q&A</p>
        <Btn width="228px" height="48px" bgColor="#B6D8FF" fontWeight="bold">
          Задать вопрос в WhatsApp
        </Btn>
      </div>

      <div className={styles.lower_section}>
        {data.map((item, i) => (
          <QuestionRow key={i} question={item.q} answer={item.a} />
        ))}
      </div>
    </div>
  );
};

export default Questions;
