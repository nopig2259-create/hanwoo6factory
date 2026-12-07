import { useState, type ReactNode } from "react";
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Clock3,
  Facebook,
  Instagram,
  MapPin,
  MessageCircle,
  PackageCheck,
  Phone,
  Plus,
  Search,
  ShoppingBag,
  Truck,
  X,
} from "lucide-react";

type CutId = "등심" | "안심" | "채끝" | "갈비살" | "불고기" | "국거리" | "육회";

type Product = { name: string; cut: CutId; size: string; price: string; note: string; tone: string; image: string };

const products: Product[] = [
  { name: "1++ 꽃등심 구이용", cut: "등심", size: "300g", price: "48,000원", note: "마블링이 풍부한 대표 구이 부위", tone: "meat-rose", image: "/assets/beef-ribeye.jpg" },
  { name: "1++ 안심 스테이크용", cut: "안심", size: "300g", price: "52,000원", note: "부드럽고 담백한 스테이크용", tone: "meat-pink", image: "/assets/beef-tenderloin.jpg" },
  { name: "1++ 채끝 구이용", cut: "채끝", size: "300g", price: "45,000원", note: "고소한 풍미가 좋은 구이 부위", tone: "meat-red", image: "/assets/beef-strip.jpg" },
  { name: "1++ 갈비살 구이용", cut: "갈비살", size: "300g", price: "42,000원", note: "쫀득한 식감과 진한 육향", tone: "meat-ruby", image: "/assets/beef-strip.jpg" },
  { name: "1++ 불고기용", cut: "불고기", size: "300g", price: "26,000원", note: "얇게 썰어 다양한 요리에 활용", tone: "meat-coral", image: "/assets/beef-bulgogi.png" },
  { name: "1++ 국거리용", cut: "국거리", size: "300g", price: "24,000원", note: "국과 찌개에 잘 어울리는 담백한 부위", tone: "meat-burgundy", image: "/assets/beef-bulgogi.png" },
  { name: "1++ 육회용", cut: "육회", size: "300g", price: "29,000원", note: "신선하게 손질한 육회용", tone: "meat-crimson", image: "/assets/beef-yukhoe.png" },
];

const cutInfo: Record<CutId, { description: string; use: string; products: string }> = {
  등심: { description: "마블링과 풍미가 좋아 가장 먼저 찾게 되는 부위입니다.", use: "구이 · 스테이크", products: "1++ 꽃등심 구이용" },
  안심: { description: "결이 곱고 부드러워 특별한 식사에 잘 어울립니다.", use: "스테이크 · 구이", products: "1++ 안심 스테이크용" },
  채끝: { description: "고소한 풍미와 탄탄한 식감을 함께 즐길 수 있습니다.", use: "구이 · 스테이크", products: "1++ 채끝 구이용" },
  갈비살: { description: "진한 육향과 쫀득한 식감이 매력적인 부위입니다.", use: "구이 · 숯불구이", products: "1++ 갈비살 구이용" },
  불고기: { description: "얇게 썰어 재우거나 볶아 먹기 좋은 활용도 높은 부위입니다.", use: "불고기 · 샤브샤브", products: "1++ 불고기용" },
  국거리: { description: "국과 찌개에 넣었을 때 담백하고 깊은 맛을 냅니다.", use: "국 · 찌개 · 장조림", products: "1++ 국거리용" },
  육회: { description: "신선한 고기를 정성껏 손질해 육회로 즐기기 좋습니다.", use: "육회 · 육사시미", products: "1++ 육회용" },
};

const cutOrder: CutId[] = ["등심", "안심", "채끝", "갈비살", "불고기", "국거리", "육회"];

function CowDiagram({ activeCut, onSelect }: { activeCut: CutId; onSelect: (cut: CutId) => void }) {
  const zone = (cut: CutId, children: ReactNode) => (
    <g className={`cow-zone ${activeCut === cut ? "active" : ""}`} role="button" tabIndex={0} aria-label={`${cut} 선택`} onClick={() => onSelect(cut)} onKeyDown={(event) => event.key === "Enter" && onSelect(cut)}>
      {children}
    </g>
  );

  return (
    <div className="cow-map cow-map-art" aria-label="한우 부위 안내 평면도">
      <img src="/assets/hanwoo-cow-map.svg" alt="왼쪽을 바라보는 한우 소 일러스트" />
      <svg viewBox="0 0 760 427" role="img" aria-labelledby="cow-map-title cow-map-desc">
        <title id="cow-map-title">한우 부위별 선택 그림</title>
        <desc id="cow-map-desc">소 그림 안의 부위를 클릭하면 해당 상품을 확인할 수 있습니다.</desc>
        {zone("불고기", <><path d="M165 205 C182 181 226 168 275 177 L276 315 C241 322 207 313 184 290 C165 270 157 238 165 205 Z" /><text x="221" y="244">불고기</text><text className="zone-sub" x="221" y="261">얇은 슬라이스</text></>)}
        {zone("등심", <><path d="M275 143 C322 119 391 112 446 125 L447 214 C391 217 333 215 275 218 C270 191 270 166 275 143 Z" /><text x="360" y="169">등심</text><text className="zone-sub" x="360" y="186">구이</text></>)}
        {zone("안심", <><path d="M446 126 C476 122 509 127 537 139 L526 219 C500 220 474 217 447 214 C445 185 444 153 446 126 Z" /><text x="485" y="169">안심</text><text className="zone-sub" x="485" y="185">스테이크</text></>)}
        {zone("채끝", <><path d="M537 139 C572 145 606 159 625 181 C627 200 620 222 611 242 L526 219 C531 193 534 164 537 139 Z" /><text x="575" y="184">채끝</text><text className="zone-sub" x="575" y="201">구이</text></>)}
        {zone("갈비살", <><path d="M275 218 C331 216 393 216 447 214 L457 305 C401 310 337 313 276 316 C271 284 271 249 275 218 Z" /><text x="367" y="258">갈비살</text><text className="zone-sub" x="367" y="275">진한 육향</text></>)}
        {zone("국거리", <><path d="M457 215 C509 220 564 231 611 242 C605 278 587 310 560 328 C527 322 491 314 457 305 C460 275 460 244 457 215 Z" /><text x="533" y="264">국거리</text><text className="zone-sub" x="533" y="281">국·찌개</text></>)}
        {zone("육회", <><path d="M276 316 C335 313 401 309 457 305 C493 314 529 322 560 328 C529 349 488 359 438 360 C394 361 350 357 315 353 C294 345 281 334 276 316 Z" /><text x="416" y="331">육회</text><text className="zone-sub" x="416" y="347">신선 손질</text></>)}
      </svg>
    </div>
  );
}

function SteakIllustration() {
  return (
    <svg className="steak-illustration" viewBox="0 0 210 150" role="img" aria-label="귀여운 한우 스테이크 일러스트">
      <path className="steak-shadow" d="M37 118 C66 136 148 136 180 113" />
      <path className="steak-outline" d="M38 99 C23 76 36 40 69 28 C101 16 157 25 174 52 C190 78 171 112 136 122 C98 133 53 124 38 99 Z" />
      <path className="steak-meat" d="M51 94 C39 73 51 48 76 39 C105 28 149 34 161 55 C174 77 156 99 130 108 C98 119 62 112 51 94 Z" />
      <path className="steak-fat" d="M77 51 C89 42 108 43 114 53 C120 63 111 72 99 72 C85 72 72 63 77 51 Z" />
      <path className="steak-fat small" d="M132 76 C139 68 151 70 153 78 C155 86 147 91 139 89 C132 87 128 82 132 76 Z" />
      <path className="steak-glint" d="M62 78 C66 61 76 53 88 48 M61 88 C64 96 71 101 78 104" />
      <circle className="steak-sprinkle" cx="119" cy="47" r="2" /><circle className="steak-sprinkle" cx="145" cy="58" r="2" /><circle className="steak-sprinkle" cx="91" cy="97" r="2" />
      <path className="steak-face" d="M91 83 Q96 88 101 83 M117 83 Q122 88 127 83" />
      <circle className="steak-cheek" cx="82" cy="88" r="4" /><circle className="steak-cheek" cx="136" cy="88" r="4" />
    </svg>
  );
}

export default function Home() {
  const [activeCut, setActiveCut] = useState<CutId>("등심");
  const [kakaoOpen, setKakaoOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const activeInfo = cutInfo[activeCut];
  const activeProducts = products.filter((product) => product.cut === activeCut);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenu(false);
  };

  return (
    <div className="hanwoo-site">
      <div className="sample-bar"><span>샘플 쇼핑몰</span> 실제 판매 전 상품·가격·배송 정보를 확인해 주세요 <button onClick={() => setKakaoOpen(true)}>상담 요청하기 <ChevronRight size={13} /></button></div>
      <header className="hanwoo-header">
        <div className="header-wrap">
	          <button className="hanwoo-logo" onClick={() => go("top")} aria-label="한우6공장 홈으로 이동"><img src="/assets/hanwoo6-brand-logo.svg" alt="한우6공장 정육점 로고" /></button>
          <nav className={mobileMenu ? "hanwoo-nav open" : "hanwoo-nav"}>
            <button onClick={() => go("products")}>부위별 한우</button>
            <button onClick={() => go("products")}>추천상품</button>
            <button onClick={() => go("gift")}>선물세트</button>
            <button onClick={() => go("guide")}>배송안내</button>
            <button onClick={() => go("brand")}>한우6공장</button>
          </nav>
          <div className="header-actions"><button aria-label="검색"><Search size={19} /></button><button aria-label="장바구니"><ShoppingBag size={19} /><span>0</span></button><button className="kakao-header" onClick={() => setKakaoOpen(true)}><MessageCircle size={16} /> 카톡 상담</button></div>
          <button className="mobile-trigger" onClick={() => setMobileMenu((value) => !value)} aria-label="메뉴 열기">{mobileMenu ? <X /> : <Plus />}</button>
        </div>
      </header>

      <main id="top">
        <section className="hanwoo-hero">
          <div className="hero-wrap">
            <div className="hero-copy"><div className="hero-eyebrow"><span /> DIRECT BUTCHERY · HANWOO 6 FACTORY</div><h1>원하는 부위를,<br /><em>제대로 고르는 한우.</em></h1><p>한우6공장이 직접 정육해 준비합니다.<br />오늘의 식탁에 맞는 부위를 찾아보세요.</p><div className="hero-buttons"><button className="dark-button" onClick={() => go("products")}>부위별로 고르기 <ArrowRight size={17} /></button><button className="under-button" onClick={() => setKakaoOpen(true)}>카톡으로 구매 문의 <MessageCircle size={16} /></button></div><div className="hero-trust"><span><PackageCheck size={15} /> 직접 정육</span><span><Truck size={15} /> 신선 포장</span><span><Clock3 size={15} /> 상담 주문</span></div></div>
            <div className="hero-art"><div className="hero-stamp">1++<small>HANWOO</small></div><div className="hero-card"><span className="hero-card-label">TODAY'S CUT</span><strong>등심</strong><small>부드러운 마블링<br />구이용 추천</small><SteakIllustration /></div><div className="hero-caption"><span>01</span><b>필요한 부위만<br />골라보세요.</b></div></div>
          </div>
        </section>

        <section className="category-strip"><div className="category-inner"><span className="strip-title">SHOP BY PURPOSE</span><button onClick={() => { setActiveCut("등심"); go("products"); }}>구이용 <span>꽃등심 · 안심 · 채끝</span><ChevronRight size={16} /></button><button onClick={() => { setActiveCut("불고기"); go("products"); }}>요리용 <span>불고기 · 국거리</span><ChevronRight size={16} /></button><button onClick={() => { setActiveCut("육회"); go("products"); }}>특별한 날 <span>육회 · 선물세트</span><ChevronRight size={16} /></button></div></section>


        <section className="products-section" id="products"><div className="section-wrap"><div className="products-head"><div><span className="mini-label">02 · BEST SELLERS</span><h2>오늘 고른 부위로<br /><em>맛있는 한 끼</em>를 준비하세요.</h2></div><button className="view-all" onClick={() => setKakaoOpen(true)}>전체 상품 문의 <ArrowRight size={16} /></button></div><div className="filter-row"><span>현재 선택: <b>{activeCut}</b></span><div>{cutOrder.map((cut) => <button className={activeCut === cut ? "active" : ""} key={cut} onClick={() => setActiveCut(cut)}>{cut}</button>)}</div></div><div className="product-grid">{(activeProducts.length ? activeProducts : products.slice(0, 4)).map((product) => <article className="product-card" key={product.name}><button className={`product-visual ${product.tone}`} onClick={() => setKakaoOpen(true)} aria-label={`${product.name} 상담`}><img src={product.image} alt={`${product.name} 실제 고기 사진`} /><span className="product-badge">1++</span><span className="visual-label">HANWOO 6 · SAMPLE</span></button><div className="product-meta"><span>{product.cut} · {product.size}</span><h3>{product.name}</h3><p>{product.note}</p><div className="product-bottom"><strong>{product.price}</strong><button onClick={() => setKakaoOpen(true)}>카톡 문의 <MessageCircle size={14} /></button></div></div></article>)}</div></div></section>

        <section className="gift-section" id="gift"><div className="gift-wrap"><div className="gift-visual"><div className="gift-ribbon">HANWOO<br />GIFT</div><div className="gift-box"><span>6</span></div></div><div className="gift-copy"><span className="mini-label">03 · FOR A SPECIAL DAY</span><h2>마음을 전하는 날엔<br /><em>한우 선물세트</em></h2><p>구성부터 포장, 배송 일정까지<br />카카오톡으로 편하게 상담해보세요.</p><button className="light-button" onClick={() => setKakaoOpen(true)}>선물세트 상담하기 <MessageCircle size={17} /></button></div></div></section>

        <section className="info-section" id="guide"><div className="section-wrap"><div className="section-intro compact"><span className="mini-label">04 · SERVICE GUIDE</span><h2>주문 전, 꼭<br /><em>확인해주세요.</em></h2></div><div className="info-cards"><article><span className="info-icon"><Truck /></span><h3>배송 안내</h3><p>신선한 상태로 받아보실 수 있도록 포장해 발송합니다. 희망 수령일은 카톡으로 상담해 주세요.</p><button onClick={() => setKakaoOpen(true)}>배송 문의 <ArrowRight size={15} /></button></article><article><span className="info-icon"><Phone /></span><h3>상담 주문</h3><p>원하는 부위와 중량을 남겨주시면 재고와 가격을 확인해 안내드립니다.</p><button onClick={() => setKakaoOpen(true)}>카톡 상담 <ArrowRight size={15} /></button></article><article><span className="info-icon"><MapPin /></span><h3>한우6공장 이야기</h3><p>좋은 한우를 받아 직접 정육하고, 필요한 부위를 정성껏 준비합니다.</p><button onClick={() => go("brand")}>브랜드 소개 <ArrowRight size={15} /></button></article></div></div></section>

        <section className="brand-section" id="brand"><div className="brand-wrap"><div className="brand-logo-card"><img src="/assets/hanwoo6-brand-logo.svg" alt="한우6공장 정육점 로고" /></div><div><span className="mini-label">ABOUT HANWOO 6 FACTORY</span><h2>좋은 한우를 받아,<br /><em>정성껏 직접 정육합니다.</em></h2><p>한우6공장은 부위와 용도에 맞게 고기를 고를 수 있도록 상품을 준비합니다. 아직은 샘플 사이트이지만, 고객에게 필요한 정보부터 차근차근 담아가겠습니다.</p><button className="outline-button" onClick={() => setKakaoOpen(true)}>한우6공장에 문의하기 <ArrowRight size={16} /></button></div></div></section>
      </main>

      <footer className="hanwoo-footer"><div className="footer-wrap"><div><img src="/assets/hanwoo6-brand-logo.svg" alt="한우6공장 정육점 로고" /><p>원하는 부위를, 제대로 고르는 한우.</p></div><div className="footer-links"><span>상호명 한우6공장</span><span>고객상담 카카오톡 채널</span><span>배송·교환·반품 안내</span></div><div className="socials"><button aria-label="인스타그램"><Instagram size={17} /></button><button aria-label="페이스북"><Facebook size={17} /></button><button onClick={() => setKakaoOpen(true)} aria-label="카카오톡"><MessageCircle size={17} /></button></div></div><div className="footer-bottom"><span>© HANWOO 6 FACTORY. SAMPLE PAGE.</span><span>실제 오픈 시 사업자 정보와 정책을 추가합니다.</span></div></footer>

      {kakaoOpen && <div className="modal-backdrop" role="presentation" onClick={() => setKakaoOpen(false)}><div className="kakao-modal" role="dialog" aria-modal="true" aria-labelledby="kakao-title" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setKakaoOpen(false)} aria-label="닫기"><X size={19} /></button><div className="kakao-icon"><MessageCircle size={25} /></div><span className="modal-kicker">HANWOO 6 FACTORY</span><h2 id="kakao-title">카카오톡으로<br /><em>편하게 물어보세요.</em></h2><p>원하는 부위, 중량, 배송일을 남겨주시면 확인 후 안내해드립니다.</p><div className="fake-chat"><span className="fake-dot" /><div><b>한우6공장 카카오톡 채널</b><small>샘플 상담 화면입니다</small></div><ChevronRight size={17} /></div><button className="kakao-start" onClick={() => setKakaoOpen(false)}>상담 시작하기 <ArrowRight size={16} /></button><small className="sample-note">※ 현재는 샘플 페이지이며 실제 카카오톡 채널로 연결되지 않습니다.</small></div></div>}
    </div>
  );
}
