import React from "react";
import s from "./review-marquee.module.css";
import Image from "next/image";

export default function ReviewMarquee({ speed = 35 }: { speed?: number }) {
  const reviews = [
    {
      id: 1,
      name: "Анна К.",
      city: "",
      text: "Получил права за 2 месяца — огромная благодарность менеджеру Алине и команде!",
    },
    {
      id: 2,
      name: "Влад Туранов",
      image: "/images/2.png",
      city: "Москва, Россия",
      text: "Не мог сдать в РФ 5 раз, уже отчаялся, но потом наткнулся на сайт. Спасибо!",
    },
    {
      id: 3,
      name: "Мария Хлещенко",
      image: "/images/3.png",
      city: "Ростов-на-Дону, Россия",
      text: "Однозначно рекомендую, получила права всего за половину месяца!",
    },
    {
      id: 4,
      name: "Иван Иванов",
      image: "/images/Image.png",
      city: "Хабаровск, Россия",
      text: "Получил права за 2 месяца — огромная благодарность менеджеру Алине и команде!",
    },
    { id: 5, name: "Дмитрий А.", city: "", text: "Поддержка всегда на связи." },
  ];

  const duplicated = [...reviews, ...reviews];

  return (
    <div className={s.root}>
      <div className={s.fadeLeft} />
      <div className={s.fadeRight} />
      <div
        className={s.group}
        style={{ ["--marquee-duration" as any]: `${speed}s` }}
      >
        <div className={`${s.track} ${s.animate}`}>
          {duplicated.map((r, i) => (
            <Card key={`${r.id}-${i}`} {...r} />
          ))}
        </div>
      </div>
    </div>
  );
}

function Card({
  name,
  image,
  text,
  city,
}: {
  name: string;
  image?: string;
  text: string;
  city?: string;
}) {
  return (
    <div className={s.card}>
      <p className={s.text}>{text}</p>
            <div className={s.cardTop}>
        {image && (
          <Image
            src={image}
            alt={`${name} фото`}
            width={48}
            height={48}
            className={s.avatar}
          />
        )}
        <div>
          <div className={s.name}>{name}</div>
          {city && <div className={s.city}>{city}</div>}
        </div>
      </div>
    </div>
  );
}
