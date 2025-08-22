export default function Hero() {
    return (
        <>
            <section className="section-box">
                <div className="banner-hero hero-5">
                    <div className="banner-image-main">
                        <div className="img-bg" />
                        <div className="blur-bg blur-move" />
                    </div>
                    <div className="banner-inner-top">
                        <div className="container">
                            <div className="box-banner-left pt-20">
                                {/* 🔑 Badge (Top Small Label) */}
                                <a className="btn btn-brand-5-new animated-analytics-button" href="#">
                                    <span>New</span>Next-Gen Digital Hub&nbsp;
                                    <svg className="animated-analytics-icon" xmlns="http://www.w3.org/2000/svg" width={22} height={22} viewBox="0 0 22 22" fill="none">
                                        <path d="M22 11.0003L18.4791 7.47949V10.3074H0V11.6933H18.4791V14.5213L22 11.0003Z" fill="currentColor" />
                                    </svg>
                                </a>
                                {/* 🖼️ Main Heading */}
                                <h1 className="display-2 mb-30 mt-25 neutral-0 pt-20">
                                    Turn your vision into outcomes with our digitl solutions
                                </h1>
                                {/* 📄 Subtext */}
                                <p className="text-lg neutral-500 mb-55">
                                  Our all-in-one packages combine design, tech, and marketing to guarantee measurable growth. Every plan is result-backed — if you don’t see outcomes, we keep working at no cost until you do.
                                </p>
                                <div className="header-right">
                                    {/* 📌 Button CTA */}
                                    <a className="btn btn-brand-4-medium animated-strategy-button" target="_blank" rel="noopener noreferrer"  href="https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ25Lkfhfy-PWdh1A0QqCqR4tfvQfbaz3mvxCOmGdjTv2qRRWXzwwDx2GxJQn6kEko2e_Nu52RLJ">
                                        Free Strategy Call&nbsp;
                                        <svg className="animated-arrow-icon" width={22} height={22} viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M6 16L16 6M16 6H9M16 6V13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="banner-inner-bottom">
                        <div className="container">
                            <div className="box-joined">
                                <div className="box-authors">
                                    <span className="item-author">
                                        <img src="/assets/imgs/page/homepage1/author.png" alt="Nivia" onError="this.onerror=null;this.src='https://placehold.co/40x40/EFEFEF/AAAAAA?text=A';" />
                                    </span>
                                    <span className="item-author">
                                        <img src="/assets/imgs/page/homepage1/author2.png" alt="Nivia" onError="this.onerror=null;this.src='https://placehold.co/40x40/EFEFEF/AAAAAA?text=A';" />
                                    </span>
                                    <span className="item-author">
                                        <img src="/assets/imgs/page/homepage1/author3.png" alt="Nivia" onError="this.onerror=null;this.src='https://placehold.co/40x40/EFEFEF/AAAAAA?text=A';" />
                                    </span>
                                    <span className="item-author">
                                        <span className="text-num-author text-md-bold color-brand-2">+2k</span>
                                    </span>
                                </div>
                                <span className="text-lg d-inline-block">
                                    Helped over 50+ businesses
                                    <br className="d-none d-md-block" />
                                    within 5+ countries
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}