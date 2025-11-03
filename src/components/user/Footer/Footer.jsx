function Footer() {
    return (
        <footer className="bg-black text-white p-5 pb-4 mt-auto">

            <div className="text-md-left">
                <div className="container">
                    <div className="row">

                        {/* <!-- Cột 1 --> */}
                        <div className="col-md-3 col-lg-3 col-xl-3 mx-auto mb-4">
                            <h5 className="text-uppercase fw-bold">Tên Website</h5>
                            <p className="mt-3">Đăng ký</p>
                            <p>Nhận ngay 10% cho đơn đầu</p>
                            <form className="d-flex">
                                <input type="email" className="form-control me-2" placeholder="Nhập Email" />
                                <button className="btn btn-outline-light col-2" type="submit">
                                    <i className="bi bi-send"></i>
                                </button>
                            </form>
                        </div>

                        {/* <!-- Cột 2 --> */}
                        <div className="col-md-3 col-lg-3 col-xl-3 mx-auto mb-4">
                            <h5 className="text-uppercase fw-bold">Hỗ trợ</h5>
                            <p>Đại Học Sư Phạm</p>
                            <p>exclusive@gmail.com</p>
                            <p>+88015-88888-9999</p>
                        </div>

                        {/* <!-- Cột 3 --> */}
                        <div className="col-md-3 col-lg-2 col-xl-2 mx-auto mb-4">
                            <h5 className="text-uppercase fw-bold">Tài Khoản</h5>
                            <p><a href="#" className="text-white text-decoration-none">My Account</a></p>
                            <p><a href="#" className="text-white text-decoration-none">Login / Register</a></p>
                            <p><a href="#" className="text-white text-decoration-none">Cart</a></p>
                            <p><a href="#" className="text-white text-decoration-none">Wishlist</a></p>
                            <p><a href="#" className="text-white text-decoration-none">Shop</a></p>
                        </div>

                        {/* <!-- Cột 4 --> */}
                        <div className="col-md-3 col-lg-2 col-xl-2 mx-auto mb-4">
                            <h5 className="text-uppercase fw-bold">Quick Link</h5>
                            <p><a href="#" className="text-white text-decoration-none">Privacy Policy</a></p>
                            <p><a href="#" className="text-white text-decoration-none">Terms Of Use</a></p>
                            <p><a href="#" className="text-white text-decoration-none">FAQ</a></p>
                            <p><a href="#" className="text-white text-decoration-none">Contact</a></p>
                        </div>

                        <div className="col-md-3 col-lg-2 col-xl-2 mx-auto mb-4">
                            <a href="#" className="text-white me-4"><i className="bi bi-facebook"></i></a>
                            <a href="#" className="text-white me-4"><i className="bi bi-twitter"></i></a>
                            <a href="#" className="text-white me-4"><i className="bi bi-instagram"></i></a>
                            <a href="#" className="text-white me-4"><i className="bi bi-linkedin"></i></a>
                        </div>

                    </div>
                </div>

                {/* <!-- Copyright --> */}
                <div className="row mt-3">
                    <div className="col-md-12 text-center">
                        <p className="mb-0">&copy; Copyright Thanh Lâm. All rights reserved</p>
                    </div>
                </div>

            </div>

        </footer>
    )
}

export default Footer