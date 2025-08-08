import React from "react";
import "../styles/WhatsNew.css";

const whatsNewData = [
    {
        img: "https://www.mcdonalds.co.kr/upload/main/card/1751352624941.jpg",
        title: "부드러운 고구마 크로켓에",
        subtitle: "고소한 치즈가 쏙!",
    },
    {
        img: "https://www.mcdonalds.co.kr/upload/main/card/1753316622014.jpg",
        title: "익산 고구마 모짜렐라 버거와 함께",
        subtitle: "귀여운 춘식이를 만나보세요!",
    },
    {
        img: "https://www.mcdonalds.co.kr/upload/main/card/1747819170133.jpg",
        title: "맥드라이브에서 스페셜팩 구매하고",
        subtitle: "VIP 클럽 회원이 되어보세요!",
    },
    {
        img: "https://www.mcdonalds.co.kr/upload/main/card/1749548602338.jpg",
        title: "두툼한 소시지로 든든하게!",
        subtitle: "NEW 클래식 핫도그",
    },
    {
        img: "https://www.mcdonalds.co.kr/upload/main/card/1746003326777.jpg",
        title: "겉은 바삭! 속은 쫄깃!",
        subtitle: " 겉바속쫄 맥윙",
    },
    {
        img: "https://www.mcdonalds.co.kr/upload/main/card/1753838759065.jpg",
        title: "맥도날드 대표 인기 간식을",
        subtitle: " 가성비 맛집 해피 스낵으로 만나요!",
    }
];

export default function WhatsNew() {
    return (
        <div className="contArea mainCont">
            <div className="inner">
                <h2 className="titMain">McDonald's LIVE</h2>
                <ul className="whatsNew">
                    {whatsNewData.map((item, idx) => (
                        <li key={idx}>
                            <a href="#">
                                <div className="tmb">
                                    <img src={item.img} alt={item.title} />
                                </div>
                                <div className="con">
                                    <strong className="tit">{item.title}<br />{item.subtitle}</strong>
                                </div>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
