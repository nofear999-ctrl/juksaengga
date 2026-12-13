import styles from "./recommended-products.module.css";

const products = [
  { name: "갈치", photo: "hairtail-card.webp" },
  { name: "가자미", photo: "flounder.jpg" },
  { name: "삼치" },
  { name: "서대", photo: "tongue-sole.jpg" },
  { name: "임연수", photo: "atka-mackerel-card.webp" },
  { name: "동태", photo: "frozen-pollock.jpg" },
  { name: "명태포", photo: "dried-pollock-card.webp" },
  { name: "오징어", photo: "squid.png" },
  { name: "한치" },
  { name: "새우" },
];

export default function RecommendedProducts() {
  return (
    <section className={`section ${styles.section}`} id="recommended" aria-labelledby="recommended-title">
      <h2 id="recommended-title">추천상품</h2>
      <ul className={styles.grid}>
        {products.map(({ name, photo }) => (
          <li className={styles.card} key={name}>
            {photo ? (
              <img className={styles.photo} src={`/recommended/${photo}`} alt="" loading="lazy" decoding="async" />
            ) : (
              <div className={styles.placeholder}>상품 사진 준비 중</div>
            )}
            <strong>{name}</strong>
          </li>
        ))}
      </ul>
    </section>
  );
}
