import React from "react";
import { Link } from "react-router-dom";
import "./AboutShop.css";

const AboutShop = () => {
  return (
    <div className="about-shop-page">
      {/* HERO */}
      <section className="about-hero">
        <div className="container py-5">
          <div className="row align-items-center">
            <div className="col-md-6 mb-4 mb-md-0">
              <h1 className="about-title mb-3">
                QShoes – Bước Chân Phong Cách Mỗi Ngày
              </h1>
              <p className="about-subtitle">
                Chúng tôi mang đến những đôi giày chính hãng, êm ái và thời
                trang, phù hợp cho mọi hoạt động: đi học, đi làm, đi chơi
                hay tập luyện thể thao.
              </p>
              <div className="d-flex gap-3 mt-3 flex-wrap">
                <Link to="/products/filter" className="btn btn-dark">
                  Mua sắm ngay
                </Link>
                <a href="#why-us" className="btn btn-outline-dark">
                  Tại sao chọn QShoes?
                </a>
              </div>
            </div>
            <div className="col-md-6 text-center">
              <div className="about-hero-image-wrapper">
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRg9yR6vo0oVCZ9ev3eTIlTMZmGS8NEmPAaaA&s"
                  alt="Giày sneaker"
                  className="img-fluid about-hero-image"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CÂU CHUYỆN */}
      <section className="about-story py-5">
        <div className="container">
          <div className="row justify-content-center text-center mb-4">
            <div className="col-lg-8">
              <h2>Câu chuyện của QShoes</h2>
              <p className="text-muted mt-3">
                QShoes được thành lập bởi những người trẻ yêu thời trang và
                đam mê sneaker. Chúng tôi hiểu cảm giác tìm được một đôi
                giày vừa đẹp, vừa êm, lại vừa “hợp ví tiền” khó như thế nào.
                Vì vậy, QShoes ra đời với mong muốn mang đến trải nghiệm
                mua giày online đơn giản, minh bạch và đáng tin cậy.
              </p>
            </div>
          </div>

          <div className="row text-center g-4">
            <div className="col-md-4">
              <div className="about-card">
                <i className="bi bi-bag-check-fill about-icon"></i>
                <h5>Sản phẩm chính hãng</h5>
                <p>
                  Hợp tác cùng nhiều nhà phân phối uy tín, đảm bảo nguồn
                  gốc và chất lượng sản phẩm.
                </p>
              </div>
            </div>

            <div className="col-md-4" id="why-us">
              <div className="about-card">
                <i className="bi bi-heart-fill about-icon"></i>
                <h5>Đặt trải nghiệm lên hàng đầu</h5>
                <p>
                  Từ khâu tư vấn, đặt hàng đến hậu mãi – mọi thứ đều được
                  tối ưu để bạn cảm thấy hài lòng.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="about-card">
                <i className="bi bi-emoji-smile-fill about-icon"></i>
                <h5>Hơn 10.000 khách hàng tin tưởng</h5>
                <p>
                  QShoes tự hào đồng hành cùng hàng ngàn bước chân trên
                  khắp Việt Nam.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LÝ DO CHỌN */}
      <section  className="about-why-us py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-4">Tại sao chọn QShoes?</h2>

          <div className="row g-4">
            <div className="col-md-6">
              <div className="d-flex">
                <div className="me-3">
                  <i className="bi bi-truck about-icon-sm"></i>
                </div>
                <div>
                  <h6>Giao hàng nhanh chóng</h6>
                  <p className="mb-0 text-muted">
                    Giao hàng toàn quốc,
                    cập nhật trạng thái đơn hàng liên tục.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="d-flex">
                <div className="me-3">
                  <i className="bi bi-arrow-repeat about-icon-sm"></i>
                </div>
                <div>
                  <h6>Đổi trả linh hoạt</h6>
                  <p className="mb-0 text-muted">
                    Hỗ trợ đổi size hoặc đổi mẫu trong vòng 7 ngày nếu sản
                    phẩm còn nguyên tem, hộp.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="d-flex">
                <div className="me-3">
                  <i className="bi bi-credit-card2-front about-icon-sm"></i>
                </div>
                <div>
                  <h6>Nhiều phương thức thanh toán</h6>
                  <p className="mb-0 text-muted">
                    Thanh toán khi nhận hàng (COD), chuyển khoản,... tất cả đều an toàn và tiện lợi.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="d-flex">
                <div className="me-3">
                  <i className="bi bi-headset about-icon-sm"></i>
                </div>
                <div>
                  <h6>Hỗ trợ khách hàng tận tâm</h6>
                  <p className="mb-0 text-muted">
                    Đội ngũ CSKH luôn sẵn sàng hỗ trợ bạn qua chat, Facebook
                    hoặc hotline trong giờ hành chính.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutShop;
