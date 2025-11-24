import React, { useState } from "react";
import "./ContactPage.css";

const ContactPage = () => {
    const [form, setForm] = useState({
        name: "",
        email: "",
        message: "",
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi trong thời gian sớm nhất.");
        setForm({ name: "", email: "", message: "" });
    };

    return (
        <div className="contact-page">
            {/* Header */}
            <section className="contact-header text-center py-5">
                <h1 className="fw-bold mb-3">Liên hệ QShoes</h1>
                <p className="text-muted">
                    Bạn cần tư vấn hoặc hỗ trợ? Hãy gửi lời nhắn cho chúng tôi.
                </p>
            </section>

            {/* Content */}
            <section className="contact-content container py-4">
                <div className="row g-4">
                    {/* LEFT: Contact Form */}
                    <div className="col-md-6">
                        <div className="contact-card p-4">
                            <h4 className="mb-3">Gửi tin nhắn cho chúng tôi</h4>
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="form-label">Họ và tên</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="name"
                                        value={form.name}
                                        onChange={handleChange}
                                        required
                                        placeholder="Nhập họ tên của bạn"
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Email</label>
                                    <input
                                        type="email"
                                        className="form-control"
                                        name="email"
                                        value={form.email}
                                        onChange={handleChange}
                                        required
                                        placeholder="email@example.com"
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Tin nhắn</label>
                                    <textarea
                                        className="form-control"
                                        rows="5"
                                        name="message"
                                        value={form.message}
                                        onChange={handleChange}
                                        required
                                        placeholder="Bạn muốn nhắn gì cho QShoes?"
                                    ></textarea>
                                </div>

                                <button type="submit" className="btn btn-dark w-100">
                                    Gửi tin nhắn
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* RIGHT: Contact Info */}
                    <div className="col-md-6">
                        <div className="contact-card p-4">
                            <h4 className="mb-3">Thông tin liên hệ</h4>

                            <ul className="list-unstyled">
                                <li className="mb-3">
                                    <i className="bi bi-geo-alt-fill me-2 contact-icon"></i>
                                    123 Sneaker Street, Quận 1, TP. Hồ Chí Minh
                                </li>

                                <li className="mb-3">
                                    <i className="bi bi-telephone-fill me-2 contact-icon"></i>
                                    0123 456 789
                                </li>

                                <li className="mb-3">
                                    <i className="bi bi-envelope-fill me-2 contact-icon"></i>
                                    support@qshoes.vn
                                </li>

                                <li className="mb-3">
                                    <i className="bi bi-clock-fill me-2 contact-icon"></i>
                                    Thứ 2 - Thứ 7: 8:00 - 21:30
                                </li>
                            </ul>

                            <h5 className="mt-4 mb-2">Kết nối với chúng tôi</h5>
                            <div className="d-flex gap-3">
                                <i className="bi bi-facebook contact-social"></i>
                                <i className="bi bi-instagram contact-social"></i>
                                <i className="bi bi-youtube contact-social"></i>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Map */}
                <div className="contact-map mt-5">
                    <h4 className="mb-3 text-center">Bản đồ cửa hàng</h4>

                    <div className="contact-map-embed">
                        {/* Bạn có thể thay iframe này bằng Google Maps thật */}
                        <div className="contact-map-placeholder">
                            Google Maps sẽ được nhúng ở đây (theo yêu cầu).
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ContactPage;
