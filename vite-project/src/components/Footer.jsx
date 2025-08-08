import React from "react";
import "../styles/Footer.css";

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footArea">
                {/* fUtil - 사이트맵 링크 */}
                <ul className="fUtil">
                    <li className="privacy">
                        <a href="/kor/etc/private.do">개인정보 처리방침</a>
                    </li>
                    <li><a href="/kor/etc/sitemap.do">사이트맵</a></li>
                    <li><a href="/kor/store/rental.do">임차문의</a></li>
                    <li><a href="/kor/etc/private.do">고객문의</a></li>
                    <li><a href="/kor/etc/private.do">인재채용</a></li>
                </ul>

                {/* fSns - SNS 아이콘 */}
                <ul className="fSns">
                    <li>
                        <a
                            href="https://www.facebook.com/McDonaldsKorea"
                            className="fb"
                            target="_blank"
                            rel="noopener noreferrer"
                            title="새창 열림"
                        >
                            맥도날드 페이스북
                        </a>
                    </li>
                    <li>
                        <a
                            href="https://www.instagram.com/mcdonalds_kr/"
                            className="ig"
                            target="_blank"
                            rel="noopener noreferrer"
                            title="새창 열림"
                        >
                            맥도날드 인스타그램
                        </a>
                    </li>
                    <li>
                        <a
                            href="https://www.youtube.com/user/McDonaldsKor"
                            className="yt"
                            target="_blank"
                            rel="noopener noreferrer"
                            title="새창 열림"
                        >
                            맥도날드 유투브
                        </a>
                    </li>
                    <li>
                        <a
                            href="https://story.kakao.com/ch/mcdonalds/feed"
                            className="ks"
                            target="_blank"
                            rel="noopener noreferrer"
                            title="새창 열림"
                        >
                            맥도날드 카카오스토리
                        </a>
                    </li>
                    <li className="web_accessibility">
                        <a
                            href="http://kdaa.or.kr/CertificationSite/WA/2200/Detail"
                            target="_blank"
                            rel="noopener noreferrer"
                            title="한국디지털접근성진흥원 홈페이지 바로가기_새창"
                        >
                            <img
                                src="https://www.mcdonalds.co.kr/kor/images/common/web_accessibility.png"
                                alt="접근성 마크"
                            />
                        </a>
                    </li>
                </ul>

                {/* fInfo - 회사 정보 */}
                <div className="fInfo">
                    <ul className="info">
                        <li>한국맥도날드(유)</li>
                        <li>대표이사: 김기원</li>
                        <li>사업자등록번호: 101-81-26409</li>
                        <li>전화주문: 1600-5252</li>
                    </ul>
                    <p className="copy">
                        COPYRIGHT © 2019 ALL RIGHTS RESERVED BY McDonald's.
                    </p>
                </div>

                {/* f_isms - ISMS 인증 */}
                <div className="f_isms" >
                    <div className="icon">
                        <img src="https://www.mcdonalds.co.kr/kor/images/common/web_isms.png" alt="ISMS" />
                    </div>
                    <p className="info">
                        [인증범위 : 대외서비스(홈페이지, 맥딜리버리, 채용, VOC, 쿠폰앱)
                        (심사받지 않은 물리적 인프라 영역 제외)]
                    </p>
                    <p className="date">
                        [유효기간 : 2024. 08. 07 ~ 2027. 08. 06.]
                    </p>
                </div>
            </div>
        </footer>
    );
}
