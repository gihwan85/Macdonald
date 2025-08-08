import React, { useState } from "react";
import Header from "./components/Header.jsx";
import MainEvent from "./components/MainEvent.jsx";
import WhatsNew from "./components/WhatsNew.jsx";
import Footer from "./components/Footer.jsx";
import Modal from "./components/Modal.jsx";
import './styles/main.css'; // 여기에만 import
import MainVisual from "./MainVisual.jsx";

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="wrapper">
      <Header onOpenModal={() => setIsModalOpen(true)} />

      <MainVisual /> {/* 👈 여기 꼭 있어야 함 */}

      <div id="container">
        <div className="content">
          <MainEvent />
          <WhatsNew />
        </div>
      </div>
      <Footer />

      {/* <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="이벤트 안내"
      >
        <p>여기에 이벤트 상세 내용을 입력하세요.</p>
      </Modal> */}
    </div>
  );
}
