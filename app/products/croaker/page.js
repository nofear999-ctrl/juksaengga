import Link from "next/link";

export const metadata = {
  title: "민어조기 상세 안내 | 죽은척하는생선가게",
  description: "반건조 민어조기의 손질, 개별 포장, 크기별 용도와 상품 정보를 확인하세요.",
};

export default function CroakerPage() {
  return (
    <main className="product-detail">
      <Link href="/#products" className="product-detail-back">대표 인기상품으로 돌아가기</Link>
      <h1>민어조기 상세 안내</h1>
      <img
        src="/croaker-detail.png"
        width={860}
        height={21448}
        alt="반건조 민어조기 상세 안내. 손질과 조리 방법, 개별 진공 포장, 크기별 용도, 보관 방법과 상품 정보."
        className="product-detail-image"
      />
      <Link href="/#products" className="button">대표 인기상품으로 돌아가기</Link>
    </main>
  );
}
