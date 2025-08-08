import React from "react";
import "../styles/MainEvent.css";

export default function MainEvent() {
    return (
        <div className="mainEvent basicSwiper">
            <button className="ctrl prev" type="button">이전 배너 보기</button>
            <div className="swiper"></div>
            <button className="ctrl next" type="button">다음 배너 보기</button>
            <div className="indicator"></div>
        </div>
    );
}
