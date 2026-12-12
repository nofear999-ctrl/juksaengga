import RecommendedProducts from "./recommended-products";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <div className="notice">네이버 스마트스토어 · 그립 라이브 · 틱톡 라이브</div>
      <header>
        <a className="brand" href="#" aria-label="죽은척하는생선가게 홈">
          <img src="/storefront-lettering-source.png" alt="죽은척하는생선가게" width="750" height="600" />
        </a>
        <nav aria-label="주 메뉴">
          <a href="#story">죽생가 이야기</a>
          <a href="#process">손질 과정</a>
          <a href="#products">상품 소개</a>
          <a href="#store">온라인 구매</a>
          <a href="#live">라이브 방송</a>
        </nav>
      </header>
      <main>
        <section className="hero" id="story" aria-labelledby="headline">
          <img className="hero-image" src="/mackerel-banner-1-v3.png" width="1860" height="846" alt="고등어 세밀화와 꼬리표. 직접선별, 깔끔손질, 소금간, 세척완료, 진공포장." />
          <div className="hero-copy">
            <h1 id="headline">살아 있는 듯 싱싱하게,<br />한 마리씩 정성껏.</h1>
            <p>대표가 직접 고른 생선을 손질하고 소금간한 뒤, 세척·건조를 거쳐 진공 포장합니다.</p>
            <div className="buttons">
              <a className="button" href="#store">스마트스토어에서 구매하기</a>
              <a className="button secondary" href="#live">라이브 방송 보기</a>
            </div>
          </div>
        </section>
        <section className="section" id="process">
          <h2>고르는 순간부터, 포장하는 순간까지.</h2>
          <p>대표가 생선을 직접 선별하고, 손질부터 포장까지 맡습니다.</p>
          <ol className="steps">
            <li>
              <figure>
                <div className="process-photo selection" role="img" aria-label="얼음 위에 놓인 고등어">
                </div>
                <figcaption>
                  <strong>선별</strong>
                  <span>대표가 생선을 한 마리씩 살펴 고릅니다.</span>
                </figcaption>
              </figure>
            </li>
            <li>
              <figure>
                <div className="process-photo preparation" role="img" aria-label="생선을 손질하는 장갑 낀 손">
                </div>
                <figcaption>
                  <strong>손질</strong>
                  <span>고른 생선을 직접 손질하고 소금간합니다.</span>
                </figcaption>
              </figure>
            </li>
            <li>
              <figure>
                <div className="process-photo packaging" role="img" aria-label="진공 포장된 고등어">
                </div>
                <figcaption>
                  <strong>상품 완성</strong>
                  <span>세척하고 건조한 뒤 진공 포장합니다.</span>
                </figcaption>
              </figure>
            </li>
          </ol>
        </section>
        <section className="section" id="products" aria-labelledby="products-title">
          <h2 id="products-title">대표 인기상품</h2>
          <ul className="products">
            <li>
              <figure>
                <div className="product-photo rockfish" role="img" aria-label="뽈락 상품 사진">
                </div>
                <figcaption>뽈락</figcaption>
              </figure>
            </li>
            <li>
              <figure>
                <div className="product-photo mackerel" role="img" aria-label="고등어 상품 사진">
                </div>
                <figcaption>고등어</figcaption>
              </figure>
            </li>
            <li>
              <Link href="/products/croaker" className="product-detail-link" aria-label="민어조기 상세 안내 보기">
                <figure>
                  <div className="product-photo croaker" aria-hidden="true" />
                  <figcaption>민어조기</figcaption>
                </figure>
              </Link>
            </li>
          </ul>
          <a className="button" href="#store">구매 채널 안내</a>
        </section>
        <RecommendedProducts />
        <div className="channels">
          <section className="section" aria-labelledby="channels-title">
            <h2 id="channels-title">온라인 구매·라이브 방송</h2>
            <p>시안에서는 채널별 안내를 확인할 수 있어요.</p>
            <div className="channel-grid">
              <div className="channel" id="store">
                <strong>네이버 스마트스토어</strong>
                <small>상품 구매</small>
              </div>
              <div className="channel" id="live">
                <strong>그립 라이브</strong>
                <small>라이브 방송</small>
              </div>
              <div className="channel">
                <strong>틱톡 라이브</strong>
                <small>라이브 방송</small>
              </div>
            </div>
          </section>
        </div>
      </main>
      <footer>죽은척하는생선가게</footer>
    </>
  );
}
