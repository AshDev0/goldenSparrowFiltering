import React from 'react'

const HomeProductCard = () => {
  return (
    <section className="py-12 sm:py-16 bg-neutral-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-start lg:items-center mb-8 flex-wrap gap-4">
                <div className="w-full lg:w-auto">
                  <div className="flex items-center space-x-4 mb-2">
                    <div className="w-12 h-0.5 bg-gradient-to-r from-[#FFD200] to-[#F7971E] rounded-full"></div>
                    <span className="text-base font-bold tracking-wider gradient-text uppercase">
                      Golden Sparrow Select
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-neutral-900 mb-2">
                    This week's top Machines
                  </h2>
                  <p className="text-base sm:text-lg text-neutral-600">
                    Handpicked for performance and reliability
                  </p>
                </div>
    
                {/* <Link
                  to="/products"
                  className="inline-flex items-center px-4 sm:px-6 py-2 sm:py-3 bg-accent-600 text-white rounded-lg hover:bg-accent-700 transition-colors font-semibold shadow-soft text-sm sm:text-base w-full sm:w-auto justify-center mt-4 lg:mt-0"
                >
                  View All
                  <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 ml-1" />
                </Link> */}
              </div>
    
    <div className="block sm:hidden">
            <Swiper
              spaceBetween={12} // spacing between slides
              slidesPerView={1.1} // show 1 full + small part of next card
            >
              <SwiperSlide>
                <div className="card">
                  <div className="image-container">
                    <img
                      src="./images/forklift_10_ton.png"
                      alt="10-Ton UN Diesel Forklift"
                      className="bulldozer-image"
                    />
                  </div>
                  <div className="content">
                    <div>
                      <div className="flex items-start justify-between">
                        <h2 className="title">10-Ton UN Diesel Forklift</h2>
                        <div className="logo">
                          <img src="./images/un_only.png" alt="un logo" />
                        </div>
                      </div>
                      <div className="flex items-center my-1">
                        <Calendar className="w-4 h-4 mr-2 text-[#aba7a7]" />
                        <p className="year">Year: 2025</p>
                      </div>
                    </div>
                    <div className="actions">
                      <Link
                        to="/product/10-ton-un-diesel-forklift/gs1365"
                        className="view-details"
                      >
                        View Details
                      </Link>
                      <button onClick={handleModal} className="submit-btn">
                        Submit
                      </button>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
    
              {/* Repeat SwiperSlide for other cards */}
              <SwiperSlide>
                <div className="card">
                  <div className="image-container">
                    <img
                      src="./images/excavator_35_ton.png"
                      alt="3.5 Ton Rippa Excavator"
                      className="bulldozer-image"
                    />
                  </div>
                  <div className="content">
                    <div>
                      <div className="flex items-center justify-between">
                        <h2 className="title">3.5 Ton - R32-Pro Rippa Mini Excavator</h2>
                        <div className="logo">
                          <img src="./images/rippa_only.png" alt="rippa logo" />
                        </div>
                      </div>
                      <div className="flex items-center my-1">
                        <Calendar className="w-4 h-4 mr-2 text-[#aba7a7]" />
                        <p className="year">Year: 2025</p>
                      </div>
                    </div>
                    <div className="actions">
                      <Link
                        to="/product/3-5-ton-r32-pro-rippa-mini-excavator/gs1366"
                        className="view-details"
                      >
                        View Details
                      </Link>
                      <button onClick={handleModal} className="submit-btn">
                        Submit
                      </button>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
    
              <SwiperSlide>
                  <div class="card">
                    <div class="image-container">
                        <img src="./images/backhoeLoader.png" alt="10-Ton UN Diesel Forklift" class="bulldozer-image" />
                    </div>
                    <div class="content">
                      <div>
                        <div className=" flex items-center justify-between">
                          <div>
                            <h2 class="title">RB-29 - Backhoe Loader Rippa</h2>
                            
                          </div>
                          <div class="logo"><img src="./images/rippa_only.png" alt="un logo"/></div>
                        </div>
                        <div className="flex items-center my-1">
                        <Calendar className="w-4 h-4 mr-2 text-[#aba7a7]" />
                        <p class="year">Year: 2025</p>
                        </div>
                      </div>
                      <div class="actions">
                          <Link to='/product/rb-29-backhoe-loader-rippa/gs1372' class="view-details">View Details</Link>
                          <button onClick={handleModal} class="submit-btn">Submit</button>
                      </div>
                    </div>
                </div>
              </SwiperSlide>
    
              <SwiperSlide>
                <div class="card">
                  <div class="image-container">
                      <img src="./images/bulldozer.png" alt="10-Ton UN Diesel Forklift" class="bulldozer-image" />
                  </div>
                  <div class="content">
                    <div>
                      <div className=" flex items-center justify-between">
                        <div>
                          <h2 class="title">HW32D Crawler Bulldozer</h2>
                        </div>
                        <div class="logo"><img src="./images/hw_only.png" alt="un logo"/></div>
                      </div>
                      <div className="flex items-center my-2">
                      <Calendar className="w-4 h-4 mr-2 text-[#aba7a7]" />
                      <p class="year">Year: 2025</p>
                      </div>
                    </div>
                    <div class="actions">
                        <Link to='/product/hw32d-crawler-bulldozer/gs1368' class="view-details">View Details</Link>
                        <button onClick={handleModal} class="submit-btn">Submit</button>
                    </div>
                  </div>
              </div>
              </SwiperSlide>
    
    
            </Swiper>
          </div>
    
          <div className="hidden sm:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            <div class="card">
            <div class="image-container">
                <img src="./images/forklift_10_ton.png" alt="10-Ton UN Diesel Forklift" class="bulldozer-image" />
            </div>
            <div class="content">
              <div>
                <div className=" flex items-start justify-between">
                  <div>
                    <h2 class="title">10-Ton UN Diesel Forklift</h2>
                  </div>
                  <div class="logo"><img src="./images/un_only.png" alt="un logo"/></div>
                </div>
                <div className="flex items-center my-1">
                <Calendar className="w-4 h-4 mr-2 text-[#aba7a7]" />
                <p class="year">Year: 2025</p>
                </div>
              </div>
              <div class="actions">
                  <Link to='/product/10-ton-un-diesel-forklift/gs1365' class="view-details">View Details</Link>
                  <button onClick={handleModal} class="submit-btn">Submit</button>
              </div>
            </div>
        </div>
        <div class="card">
            <div class="image-container">
                <img src="./images/excavator_35_ton.png" alt="10-Ton UN Diesel Forklift" class="bulldozer-image" />
            </div>
            <div class="content">
              <div>
                <div className=" flex items-center justify-between">
                  <div>
                    <h2 class="title">3.5 Ton - R32-Pro Rippa Mini Excavator</h2>
                    
                  </div>
                  <div class="logo"><img src="./images/rippa_only.png" alt="rippa logo"/></div>
                </div>
                <div className="flex items-center my-1">
                <Calendar className="w-4 h-4 mr-2 text-[#aba7a7]" />
                <p class="year">Year: 2025</p>
                </div>
              </div>
              <div class="actions">
                  <Link to='/product/3-5-ton-r32-pro-rippa-mini-excavator/gs1366' class="view-details">View Details</Link>
                  <button onClick={handleModal} class="submit-btn">Submit</button>
              </div>
            </div>
        </div>
        <div class="card">
            <div class="image-container">
                <img src="./images/backhoeLoader.png" alt="10-Ton UN Diesel Forklift" class="bulldozer-image" />
            </div>
            <div class="content">
              <div>
                <div className=" flex items-center justify-between">
                  <div>
                    <h2 class="title">RB-29 - Backhoe Loader Rippa</h2>
                    
                  </div>
                  <div class="logo"><img src="./images/rippa_only.png" alt="un logo"/></div>
                </div>
                <div className="flex items-center my-1">
                <Calendar className="w-4 h-4 mr-2 text-[#aba7a7]" />
                <p class="year">Year: 2025</p>
                </div>
              </div>
              <div class="actions">
                  <Link to='/product/rb-29-backhoe-loader-rippa/gs1372' class="view-details">View Details</Link>
                  <button onClick={handleModal} class="submit-btn">Submit</button>
              </div>
            </div>
        </div>
        <div class="card">
            <div class="image-container">
                <img src="./images/bulldozer.png" alt="10-Ton UN Diesel Forklift" class="bulldozer-image" />
            </div>
            <div class="content">
              <div>
                <div className=" flex items-center justify-between">
                  <div>
                    <h2 class="title">HW32D Crawler Bulldozer</h2>
                  </div>
                  <div class="logo"><img src="./images/hw_only.png" alt="un logo"/></div>
                </div>
                <div className="flex items-center my-2">
                <Calendar className="w-4 h-4 mr-2 text-[#aba7a7]" />
                <p class="year">Year: 2025</p>
                </div>
              </div>
              <div class="actions">
                  <Link to='/product/hw32d-crawler-bulldozer/gs1368' class="view-details">View Details</Link>
                  <button onClick={handleModal} class="submit-btn">Submit</button>
              </div>
            </div>
        </div>
        </div>
        </div>
        <style>
          {`
          .card {
                background: #ffffff;
                border-radius: 6px;
                overflow: hidden;
                width: 100%;
                max-width: 350px;
                height: 400px;
                display: flex;
                flex-direction: column;
                transition: transform 0.3s ease, box-shadow 0.3s ease;
            }
    
            .image-container {
                padding: 30px 20px;
                text-align: center;
                position: relative;
                min-height: 200px;
                display: flex;
                align-items: center;
                justify-content: center;
            }
    
            .bulldozer-image {
                width: 100%;
                max-width: 280px;
                height: auto;
                object-fit: contain;
            }
    
            .logo {
                width: 100px;
                height: auto;
                display: flex;
                align-items: center;
                justify-content: center;
            }
    
            .content {
                padding: 24px;
                flex: 1;
                display: flex;
                flex-direction: column;
                justify-content: space-between;
            }
    
            .title {
                font-size: 16px;
                font-weight: 600;
                color: #000;
                margin-bottom: 8px;
                line-height: 1.2;
            }
    
            .year {
                color: #aba7a7;
                font-size: 15px;
                font-weight: 500;
                position:relative;
            }
    
            // .year::before {
            //     position:absolute;
            //     content: '';
            //     width:12px;
            //     height:12px;
            //     background: #D9D9D9;
            //     top:50%;
            //     left:0;
            //     transform: translateY(-50%);
            //     border:2px solid D9D9D9;
                
            // }
    
            .actions {
                display: flex;
                gap: 12px;
                align-items: center;
                margin-top: auto;
            }
            .submit-btn {
                background: linear-gradient(159.21deg, #FFD200 11.19%, #F7971E 101.23%);
                color: #000;
                border: none;
                padding: 8px 24px;
                border-radius: 8px;
                font-weight: 600;
                font-size: 16px;
                cursor: pointer;
                transition: all 0.2s ease;
                box-shadow: 0 2px 8px rgba(246, 173, 85, 0.3);
            }
    
            .submit-btn:hover {
            background: linear-gradient(159.21deg, #F7971E 11.19%, #FFD200 101.23%);
                transform: translateY(-1px);
                box-shadow: 0 4px 12px rgba(246, 173, 85, 0.4);
            }
    
            .submit-btn:active {
                transform: translateY(0);
            }
    
            /* Responsive Design */
            @media (max-width: 480px) {
                body {
                    padding: 10px;
                }
    
                .card {
                    max-width: 100%;
                }
    
                .image-container {
                    padding: 20px 15px;
                    min-height: 160px;
                }
    
                .bulldozer-image {
                    max-width: 240px;
                }
    
                .logo {
                    width: 45px;
                    height: 45px;
                    font-size: 16px;
                    top: 15px;
                    right: 15px;
                }
    
                .content {
                    padding: 20px;
                }
    
                .title {
                    font-size: 20px;
                }
    
                .actions {
                    flex-direction: column;
                    gap: 16px;
                }
    
                .view-details {
                    justify-content: center;
                    order: 2;
                }
    
                .submit-btn {
                    width: 100%;
                    order: 1;
                    padding: 14px 28px;
                }
            }
    
            @media (max-width: 320px) {
                .image-container {
                    padding: 15px 10px;
                    min-height: 140px;
                }
    
                .bulldozer-image {
                    max-width: 200px;
                }
    
                .title {
                    font-size: 18px;
                }
    
                .content {
                    padding: 16px;
                }
            }
    
            /* Tablet landscape */
            @media (min-width: 481px) and (max-width: 1024px) {
                .card {
                    max-width: 400px;
                }
            }
    
            /* Large screens */
            @media (min-width: 1025px) {
                .card {
                    max-width: 380px;
                }
            }
          `}
        </style>
          </section>
  )
}

export default HomeProductCard