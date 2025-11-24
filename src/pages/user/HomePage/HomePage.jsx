// 1. Import component ProductBox và CSS của nó
import ProductBox from '@components/ProductBox/ProductBox';
import './HomePage.css';
import Banner from '@components/user/Banner/Banner';
import AllProducts from '@components/user/AllProducts/AllProducts';
import { Link } from 'react-router-dom';
import { paths } from '@routes/paths';

function HomePage() {
  return (
    <main className="flex-fill d-flex flex-column min-vh-100 py-3">
      {/* HERO: Sidebar + Banner */}
      <section className="container my-4">
        <div className="row align-items-stretch">
          {/* Main Banner */}
          <div className="col">
            <div className="hero-banner rounded-2xl overflow-hidden">
              <Banner />
            </div>
          </div>
        </div>
      </section>
      {/* ALL PRODUCTS */}
      <AllProducts />

      {/* */}
      {/* <FlashSale products={flashSalesProducts} /> */}

{/*       
      <section id="best" className="container my-5">
        <div className="d-flex align-items-center justify-content-between mb-3">
          <div>
            <span className="badge bg-danger me-2">Trong tháng</span>
            <h3 className="section-title m-0" style={{ display: 'inline-block' }}>Best Selling Products</h3>
          </div>
          <button className="btn btn-danger" style={{ padding: '10px 40px' }}>Tất cả</button>
        </div>
        <div className="row g-3">
          {bestSellingProducts.map(product => (
            <div className="col-6 col-md-4 col-lg-3" key={product.id}>
              <ProductBox product={product} />
            </div>
          ))}
        </div>
      </section> */}


      
    </main>
  );
}

export default HomePage;