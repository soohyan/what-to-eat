import Link from 'next/link';

export default function HomePage() {
  return (
    <section className="hero">
      <span className="badge">요리 초보도 쉽게</span>

      <h1>
        오늘 뭐 먹을지
        <br />
        고민될 때 🍳
      </h1>

      <p>
        간단하게 만들 수 있는 레시피를 찾아보고,
        <br />
        마음에 드는 요리는 찜해두세요.
      </p>

      <Link href="/recipes" className="primary-button">
        레시피 보러 가기
      </Link>

      <div className="feature-grid">
        <article className="feature-card">
          <span className="feature-icon">🔍</span>
          <h2>쉽게 찾기</h2>
          <p>먹고 싶은 요리를 검색해요.</p>
        </article>

        <article className="feature-card">
          <span className="feature-icon">🥗</span>
          <h2>간단한 요리</h2>
          <p>재료와 조리 순서를 확인해요.</p>
        </article>

        <article className="feature-card">
          <span className="feature-icon">❤️</span>
          <h2>찜해두기</h2>
          <p>다음에 만들 요리를 저장해요.</p>
        </article>
      </div>
    </section>
  );
}