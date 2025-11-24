
import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import { Link } from 'react-router-dom';
import { paths } from '@routes/paths';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import './Banner.css';

// import required modules
import { Pagination, Navigation, Autoplay } from 'swiper/modules';

export default function Banner() {
    return (
        <>
            <Swiper
                pagination={{
                    clickable: true,
                }}
                navigation={true}
                modules={[Pagination, Navigation, Autoplay]}
                autoplay={{ delay: 5000 }}
                loop={true}
            >
                <SwiperSlide>
                    <div className="position-relative w-100 h-100">
                        <img src="https://images.squarespace-cdn.com/content/v1/5ed6e10fb011a123217ba702/1727139534806-K219WNSVFLFTG6QOO2I3/unsplash-image-164_6wVEHfI.jpg" />
                        {/* Text & Button Overlay */}
                        <div className="position-absolute top-50 start-50 ms-5 text-white">
                            <h5 className="fw-bold">Đa dạng</h5>
                            <h2 className="fw-bold mb-3">Thiết kế trẻ trung</h2>
                            <Link to={paths.PRODUCT_FILTER} className="btn btn-light rounded-pill px-4 py-2">
                                Shop Now
                            </Link>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="position-relative w-100 h-100">
                        <img src="https://static.nike.com/a/images/f_auto,cs_srgb/w_1536,c_limit/g1ljiszo4qhthfpluzbt/nike-joyride.jpg" />
                        {/* Text & Button Overlay */}
                        <div className="position-absolute top-50 start-0 me-4 text-white">
                            <h5 className="fw-bold">Độc đáo</h5>
                            <h2 className="fw-bold mb-3">Thể thao, năng động</h2>
                            <Link to={paths.PRODUCT_FILTER} className="btn btn-light rounded-pill px-4 py-2">
                                Shop Now
                            </Link>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <img src="https://product.hstatic.net/1000230642/product/hem000700kem1_2e0a521c4112491ea8a254c8fc622c1d.jpg" />
                    {/* Text & Button Overlay */}
                    <div className="position-absolute top-0 start-0 me-4 text-black">
                        <h5 className="fw-bold">Thời trang</h5>
                        <h2 className="fw-bold mb-3">Chất lượng</h2>
                        <Link to={paths.PRODUCT_FILTER} className="btn btn-dark rounded-pill px-4 py-2">
                            Shop Now
                        </Link>
                    </div>
                </SwiperSlide>
            </Swiper >
        </>
    );
}

