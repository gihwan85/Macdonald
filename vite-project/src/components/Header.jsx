import React, { useEffect, useState } from "react";
import "../styles/Header.css"; 

const menuList = [
    {
        title: "Menu",
        subItems: ["버거", "맥런치", "맥모닝", "해피 스낵", "사이드& 디저트", "맥카페& 음료", "해피밀"],
    },
    {
        title: "Store",
        subItems: ["매장찾기", "맥드라이브", "임차문의"],
    },
    {
        title: "What's New",
        subItems: ["프로모션", "새로운 소식", "이달의 해피밀"],
    },
    {
        title: "Story",
        subItems: ["브랜드 소개", "사회적 책임과 지원", "맥도날드 품질 이야기", "맥도날드 사람들"],
    },
];

export default function Header({ onOpenModal }) {
    const [isHovering, setIsHovering] = useState(false);

    useEffect(() => {
        const onScroll = () => {
            const header = document.querySelector(".header");
            if (window.scrollY > 100) {
                header.classList.add("fixed");
            } else {
                header.classList.remove("fixed");
            }
        };
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <header className={`header ${isHovering ? "open" : ""}`}>
            <div className="headArea">
                <strong className="hLogo">
                    <a className="logo" href="/">
                        <img
                            src="https://www.mcdonalds.co.kr/kor/images/common/logo.png"
                            alt="맥도날드 로고"
                        />
                    </a>
                </strong>

                <nav className="hMenu">
                    <div
                        className="menu"
                        onMouseEnter={() => setIsHovering(true)}
                        onMouseLeave={() => setIsHovering(false)}
                    >
                        <ul className="depth1">
                            {menuList.map((menu, index) => (
                                <li key={index}>
                                    <a className="dth1" href="/">{menu.title}</a>
                                    {isHovering && (
                                        <ul className="depth2">
                                            {menu.subItems.map((subItem, subIdx) => (
                                                <li key={subIdx}>
                                                    <a className="dth2" href="/">{subItem}</a>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="util">
                        <a className="renter" href="/">임차문의</a>
                        <a className="recruit" href="/">RECRUIT</a>
                        <a className="lang" href="/">ENG</a>
                        <div className="topSearch">
                            <button className="srch" type="button" onClick={onOpenModal}>
                                검색
                            </button>
                        </div>
                    </div>
                </nav>
            </div>
        </header>
    );
}
