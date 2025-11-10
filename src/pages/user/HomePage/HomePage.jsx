// 1. Import component ProductBox và CSS của nó
import ProductBox from '@components/user/ProductBox/ProductBox';
import FlashSale from '@components/FlashSale/FlashSale';
import './HomePage.css';

// 2. Tạo một số dữ liệu giả (dummy data) để hiển thị
const flashSalesProducts = [
    {
        id: 1,
        name: 'Nike 1',
        imageUrl: 'https://images.unsplash.com/photo-1521090282850-4f4d7a0c6c34?q=80&w=1200&auto=format&fit=crop',
        price: 120,
        oldPrice: 160,
        discount: 40,
        rating: 5,
        reviewCount: 88
    },
    {
        id: 2,
        name: 'Nike 2',
        imageUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop',
        price: 960,
        oldPrice: 1160,
        discount: 25,
        rating: 4,
        reviewCount: 75
    },
    {
        id: 3,
        name: 'Nike 3',
        imageUrl: 'https://images.unsplash.com/photo-1543508282-6319a3e2621f?q=80&w=1200&auto=format&fit=crop',
        price: 370,
        oldPrice: 400,
        discount: 25,
        rating: 5,
        reviewCount: 99
    },
    {
        id: 4,
        name: 'Nike 4',
        imageUrl: 'https://images.unsplash.com/photo-1600180758890-6b94519a8ba6?q=80&w=1200&auto=format&fit=crop',
        price: 375,
        oldPrice: 400,
        discount: 25,
        rating: 4,
        reviewCount: 75
    }
];

const bestSellingProducts = [
    {
        id: 5,
        name: 'The north coat',
        imageUrl: 'https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=800&auto=format&fit=crop',
        price: 260,
        oldPrice: 360,
        discount: null, // Không có giảm giá
        rating: 5,
        reviewCount: 86
    },
    {
        id: 6,
        name: 'Gucci duffle bag',
        imageUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&auto=format&fit=crop',
        price: 960,
        oldPrice: 1160,
        discount: null,
        rating: 4,
        reviewCount: 39
    },
    {
        id: 7,
        name: 'RGB liquid CPU Cooler',
        imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop',
        price: 160,
        oldPrice: 170,
        discount: null,
        rating: 5,
        reviewCount: 203
    },
    {
        id: 8,
        name: 'Small bookshelf',
        imageUrl: 'https://images.unsplash.com/photo-1542291022-7eec264c27ff?q=80&w=800&auto=format&fit=crop',
        price: 360,
        oldPrice: null, // Không có giá cũ
        discount: null,
        rating: 4,
        reviewCount: 30
    }
];


function HomePage() {
  return (
    <main className="flex-fill d-flex flex-column min-vh-100">
      {/* */}
      <section className="container my-4">
        <div className="row">
          {/* Left Sidebar Navigation */}
          <div className="col-lg-3 mb-4">
            <div className="bg-light rounded-2xl p-3">
              <h6 className="fw-bold mb-3">Danh mục sản phẩm</h6>
              <ul className="list-unstyled">
                <li className="mb-2">
                  <a href="#" className="text-decoration-none text-dark fw-semibold">Giày Nam</a>
                </li>
                <li className="mb-2">
                  <a href="#" className="text-decoration-none text-muted">Giày Nữ</a>
                </li>
                <li className="mb-2">
                  <a href="#" className="text-decoration-none text-muted">Giày trẻ em</a>
                </li>
                <li className="mb-2">
                  <a href="#" className="text-decoration-none text-muted">Giày Da</a>
                </li>
                <li className="mb-2">
                  <a href="#" className="text-decoration-none text-muted">Giày Thể Thao</a>
                </li>
                <li className="mb-2">
                  <a href="#" className="text-decoration-none text-muted">Dép / Sandal</a>
                </li>
                <li className="mb-2">
                  <a href="#" className="text-decoration-none text-muted">Tất cả</a>
                </li>
              </ul>
            </div>
          </div>
          
          {/* Main Banner */}
          <div className="col-lg-9">
            <div id="heroCarousel" className="carousel slide">
              <div className="carousel-inner rounded-2xl overflow-hidden">
                <div className="carousel-item active">
                  <div className="position-relative hero-card bg-dark">
                    <img className="w-100 h-100 object-fit-cover"
                      src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1600&auto=format&fit=crop"
                      alt="shoe" />
                    <div className="position-absolute top-0 start-0 w-100 h-100 hero-overlay"></div>
                    <div className="position-absolute top-50 start-0 translate-middle-y text-white p-4 p-lg-5">
                      <h5 className="text-uppercase fw-semibold small">Sabrina 3 Blueprint</h5>
                      <h2 className="display-6 fw-bold">Up to 10% off Voucher</h2>
                      <p className="mb-3 text-white-50">Áp dụng cho bộ sưu tập mới.</p>
                      <a href="#" className="btn btn-light btn-lg rounded-pill">Shop Now</a>
                    </div>
                    {/* Carousel indicators */}
                    <div className="carousel-indicators">
                      <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
                      <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="1" aria-label="Slide 2"></button>
                      <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="2" aria-label="Slide 3"></button>
                      <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="3" aria-label="Slide 4"></button>
                      <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="4" aria-label="Slide 5"></button>
                    </div>
                  </div>
                </div>
                <div className="carousel-item">
                  <div className="position-relative hero-card bg-dark">
                    <img className="w-100 h-100 object-fit-cover"
                      src="https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=1600&auto=format&fit=crop"
                      alt="shoe" />
                    <div className="position-absolute top-0 start-0 w-100 h-100 hero-overlay"></div>
                    <div className="position-absolute top-50 start-0 translate-middle-y text-white p-4 p-lg-5">
                      <h5 className="text-uppercase fw-semibold small">Deal Hot</h5>
                      <h2 className="display-6 fw-bold">Flash Sale cuối tuần</h2>
                      <p className="mb-3 text-white-50">Hàng trăm mẫu giảm sâu.</p>
                      <a href="#flash" className="btn btn-light btn-lg rounded-pill">Mua ngay</a>
                    </div>
                  </div>
                </div>
              </div>
              <button className="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
              </button>
              <button className="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* */}
      <FlashSale products={flashSalesProducts} />

      {/* */}
      <section id="best" className="container my-5">
        <div className="d-flex align-items-center justify-content-between mb-3">
            <div>
                <span className="badge bg-danger me-2">Trong tháng</span>
                <h3 className="section-title m-0" style={{display: 'inline-block'}}>Best Selling Products</h3>
            </div>
            <button className="btn btn-danger" style={{padding: '10px 40px'}}>Tất cả</button>
        </div>
        <div className="row g-3">
          {/* 4. THAY THẾ HTML CŨ BẰNG VÒNG LẶP VÀ COMPONENT MỚI */}
          {bestSellingProducts.map(product => (
            <div className="col-6 col-md-4 col-lg-3" key={product.id}>
                <ProductBox product={product} />
            </div>
          ))}
          {/* Kết thúc thay thế */}
        </div>
      </section>

      
      {/* <!-- BEST SELLING --> */}
      <section id="best" className="container my-5">
        <div className="d-flex align-items-center justify-content-between mb-3">
          <h3 className="section-title m-0">Best Selling Products</h3>
          <button className="btn btn-outline-dark btn-sm rounded-pill">Tất cả</button>
        </div>
        <div className="row g-3">
          {/* <!-- 4 small highlight cards --> */}
          <div className="col-6 col-lg-3">
            <div className="card card-hover h-100">
              <img src="https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=800&auto=format&fit=crop"
                className="card-img-top" alt="shoe" />
              <div className="card-body">
                <div className="small text-muted">The north-coast</div>
                <div className="d-flex align-items-center my-1"><span className="price">$120</span><span
                  className="old-price">$160</span></div>
                <div className="rating">★★★★★ <span className="text-muted small">(86)</span></div>
              </div>
            </div>
          </div>
          <div className="col-6 col-lg-3">
            <div className="card card-hover h-100">
              <img src="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&auto=format&fit=crop"
                className="card-img-top" alt="shoe" />
              <div className="card-body">
                <div className="small text-muted">Gucci duffle bag</div>
                <div className="d-flex align-items-center my-1"><span className="price">$200</span><span
                  className="old-price">$250</span></div>
                <div className="rating">★★★★☆ <span className="text-muted small">(39)</span></div>
              </div>
            </div>
          </div>
          <div className="col-6 col-lg-3">
            <div className="card card-hover h-100">
              <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop"
                className="card-img-top" alt="shoe" />
              <div className="card-body">
                <div className="small text-muted">RGB liquid CPU Cooler</div>
                <div className="d-flex align-items-center my-1"><span className="price">$140</span><span
                  className="old-price">$190</span></div>
                <div className="rating">★★★★★ <span className="text-muted small">(203)</span></div>
              </div>
            </div>
          </div>
          <div className="col-6 col-lg-3">
            <div className="card card-hover h-100">
              <img src="https://images.unsplash.com/photo-1542291022-7eec264c27ff?q=80&w=800&auto=format&fit=crop"
                className="card-img-top" alt="shoe" />
              <div className="card-body">
                <div className="small text-muted">Small bookshelf</div>
                <div className="d-flex align-items-center my-1"><span className="price">$80</span><span
                  className="old-price">$110</span></div>
                <div className="rating">★★★★☆ <span className="text-muted small">(30)</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* <!-- BANNER --> */}
      <section className="container my-5">
        <div className="p-4 p-lg-5 bg-dark text-white rounded-2xl position-relative overflow-hidden">
          <span className="badge bg-success mb-2">Promo 9.9</span>
          <h3 className="fw-bold">Siêu Sale 9/9 !!!</h3>
          <p className="mb-4">Discount 50%</p>
          <div className="d-flex gap-2 mb-4">
            <span className="time text-dark">
              <div className="fw-bold">20</div>
              <div className="label">Ngày</div>
            </span>
            <span className="time text-dark">
              <div className="fw-bold">13</div>
              <div className="label">Giờ</div>
            </span>
            <span className="time text-dark">
              <div className="fw-bold">28</div>
              <div className="label">Phút</div>
            </span>
            <span className="time text-dark">
              <div className="fw-bold">56</div>
              <div className="label">Giây</div>
            </span>
          </div>
          <a href="#" className="btn btn-success rounded-pill">Mua Ngay</a>
          <img className="position-absolute end-0 bottom-0 d-none d-md-block"
            src="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=600&auto=format&fit=crop"
            style={{width: "280px", transform: "rotate(-12deg) translate(30%, 15%)", opacity: .4, alt: "shoe ghost"}} />
        </div>
      </section>

      {/* <!-- EXPLORE PRODUCTS GRID --> */}
      <section id="explore" className="container my-5">
        <div className="d-flex align-items-center justify-content-between mb-3">
          <h3 className="section-title m-0">Explore Our Products</h3>
          <div className="d-flex gap-2">
            <button className="btn btn-outline-secondary btn-sm rounded-circle" data-bs-target="#exploreCarousel"
              data-bs-slide="prev"><i className="bi bi-chevron-left"></i></button>
            <button className="btn btn-outline-secondary btn-sm rounded-circle" data-bs-target="#exploreCarousel"
              data-bs-slide="next"><i className="bi bi-chevron-right"></i></button>
          </div>
        </div>

        <div className="row g-3">
          {/* <!-- 8 products --> */}
          <template id="productCardTmpl">
            <div className="col-6 col-md-4 col-lg-3">
              <div className="card product-card card-hover h-100">
                <div className="position-relative">
                  <img src="" className="card-img-top" alt="product" />
                  <button className="btn btn-sm btn-light position-absolute top-0 end-0 m-2 rounded-circle"><i
                    className="bi bi-heart"></i></button>
                </div>
                <div className="card-body">
                  <div className="small text-muted product-name">Product Name</div>
                  <div className="d-flex align-items-center my-1"><span className="price product-price">$0</span><span
                    className="old-price product-old-price">$0</span></div>
                  <div className="rating">★★★★★ <span className="text-muted small">(25)</span></div>
                </div>
              </div>
            </div>
          </template>

          <div id="exploreGrid" className="row g-3"></div>

          <div className="d-flex justify-content-center mt-3">
            <a href="#" className="btn btn-outline-dark rounded-pill">Toàn bộ sản phẩm</a>
          </div>
        </div>
      </section>

      {/* <!-- NEW ARRIVAL --> */}
      <section id="new" className="container my-5">
        <h3 className="section-title mb-3">New Arrival</h3>
        <div className="row g-3">
          <div className="col-lg-6">
            <div className="card h-100 border-0 shadow-sm">
              <img className="rounded-2xl"
                src="https://images.unsplash.com/photo-1543508282-6319a3e2621f?q=80&w=1400&auto=format&fit=crop"
                alt="gold shoe" />
              <div className="card-img-overlay d-flex flex-column justify-content-end">
                <span className="badge fs-4 text-start">Bộ sưu tập Sneaker mới</span>
                <span className="fs-7 text-light text-start">"Khám phá bộ sưu tập sneaker hot <br/> trend vừa ra mắt"</span>
                <a href="#" className="btn btn-light btn-sm w-auto mt-2 rounded-pill">Mua ngay</a>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="row g-3">
              <div className="col-12">
                <div className="card border-0 shadow-sm">
                  <div className="row g-0 align-items-center">
                    <div className="col-7 p-3">
                      <h5 className="mb-1">Bộ sưu tập nữ</h5>
                      <p className="text-muted small mb-2">Năng lượng & nhẹ nhàng</p>
                      <a href="#" className="btn btn-dark btn-sm rounded-pill">Mua ngay</a>
                    </div>
                    <div className="col-5">
                      <img className="img-fluid rounded-end-2"
                        src="https://images.unsplash.com/photo-1582582429416-c1a2b3d35f0c?q=80&w=1000&auto=format&fit=crop"
                        alt="runner" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-6">
                <div className="card border-0 shadow-sm p-3 h-100">
                  <h6 className="mb-2">Thể thao</h6>
                  <p className="text-muted small">Thiết kế mới hiệu năng cao</p>
                  <a href="#" className="btn btn-outline-dark btn-sm rounded-pill">Shop Now</a>
                </div>
              </div>
              <div className="col-6">
                <div className="card border-0 shadow-sm p-3 h-100">
                  <h6 className="mb-2">Dép</h6>
                  <p className="text-muted small">Nhẹ và êm ái cho mùa hè</p>
                  <a href="#" className="btn btn-outline-dark btn-sm rounded-pill">Mua ngay</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* <!-- FEATURES STRIP --> */}
      <section className="container my-5">
        <div className="row g-3 text-center">
          <div className="col-12 col-md-4">
            <div className="feature-icon mx-auto"><i className="bi bi-truck"></i></div>
            <h6 className="mb-0">Giao Hàng Miễn Phí</h6>
            <div className="text-muted small">Áp dụng đơn nội thành</div>
          </div>
          <div className="col-12 col-md-4">
            <div className="feature-icon mx-auto"><i className="bi bi-headset"></i></div>
            <h6 className="mb-0">Hỗ Trợ 24/7</h6>
            <div className="text-muted small">Luôn sẵn sàng</div>
          </div>
          <div className="col-12 col-md-4">
            <div className="feature-icon mx-auto"><i className="bi bi-shield-check"></i></div>
            <h6 className="mb-0">Chính Sách Hoàn Trả</h6>
            <div className="text-muted small">Miễn phí trong 30 ngày</div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default HomePage;