import Link from 'next/link'

export default function Section5() {
    return (
        <>
            <section className="section-box wow animate__animated animate__fadeIn box-our-track-2">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6 mb-40">
                            {/* 🔑 Small Tagline */}
                            <div className="strate-icon"><span />Built for results</div>
                            {/* 🖼️ Heading */}
                            <h2 className="heading-2 mb-20">We turn bold ideas into measurable success stories</h2>
                            {/* 📄 Short Description */}
                            <p className="text-lg neutral-700">
                                Nexera is the next-gen agency that guarantees outcomes. <br />  We dont just provide services. We provide results
                            </p>
                            <div className="row mt-50">
                                <div className="col-lg-12">
                                    <div className="card-feature-2">
                                        <div className="card-image"><img src="/assets/imgs/page/homepage3/discover.svg" alt="Smarter packages" /></div>
                                        <div className="card-info">
                                            <Link href="#">
                                                {/* 📌 Feature Point 1 */}
                                                <h3 className="text-22-bold">Smarter packages, stronger results</h3>
                                            </Link>
                                            <p className="text-md neutral-700">
                                                All-in-one solutions built to perform from day one.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-12">
                                    <div className="card-feature-2">
                                        <div className="card-image"><img src="/assets/imgs/page/homepage3/keep.svg" alt="Risk-free growth" /></div>
                                        <div className="card-info">
                                            <Link href="#">
                                                {/* 📌 Feature Point 2 */}
                                                <h3 className="text-22-bold">Risk-free growth promise</h3>
                                            </Link>
                                            <p className="text-md neutral-700">
                                                No outcomes? We keep going at no cost until you win.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="box-buttons-feature-4">
                                <Link className="btn btn-brand-4-medium mr-20"target="_blank" rel="noopener noreferrer"  href="https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ25Lkfhfy-PWdh1A0QqCqR4tfvQfbaz3mvxCOmGdjTv2qRRWXzwwDx2GxJQn6kEko2e_Nu52RLJ">
                                    Book Free call
                                    <svg width={22} height={8} viewBox="0 0 22 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M22 3.99934L18.4791 0.478516V3.30642H0V4.69236H18.4791V7.52031L22 3.99934Z" fill="currentColor" />
                                    </svg>
                                </Link>
                                <Link className="btn btn-learmore-2" href="#">
                                    <span>
                                        <svg width={39} height={38} viewBox="0 0 39 38" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <rect x="0.5" width={38} height={38} rx={19} fill="#191919" />
                                            <g clipPath="url(#clip0_1_376)">
                                                <path d="M24.1537 16.8139L15.218 25.7497L13.75 24.2817L22.6847 15.3459H14.81V13.2695H26.2301V24.6897H24.1537V16.8139Z" fill="#C5FF55" />
                                            </g>
                                            <defs>
                                                <clipPath id="clip0_1_376">
                                                    <rect width={13} height={13} fill="white" transform="translate(13.5 13)" />
                                                </clipPath>
                                            </defs>
                                        </svg>
                                    </span>
                                    Learn More
                                </Link>
                            </div>
                        </div>
                        <div className="col-lg-6 text-center mb-40">
                            <div className="box-border-image">
                                <div className="box-image-line-1">
                                    <div className="wow fadeInDown img-1" data-wow-delay={0}><img src="/assets/imgs/page/homepage1/img-track2-1.png" alt="Nivia" /></div>
                                    <div className="wow fadeInDown img-1" data-wow-delay="0.3s"><img src="/assets/imgs/page/homepage1/img-track2-2.png" alt="Nivia" /></div>
                                </div>
                                <div className="box-image-line-2">
                                    <div className="wow fadeInLeft img-1" data-wow-delay={0}><img src="/assets/imgs/page/homepage1/img-track2-3.png" alt="Nivia" /></div>
                                    <div className="wow fadeInRight img-1" data-wow-delay="0.2s"><img src="/assets/imgs/page/homepage1/img-track2-4.png" alt="Nivia" /></div>
                                </div>
                                <div className="box-image-line-3">
                                    <div className="wow fadeInUp img-1" data-wow-delay={0}><img src="/assets/imgs/page/homepage1/img-track2-5.png" alt="Nivia" /></div>
                                    <div className="wow fadeInUp img-2" data-wow-delay="0.2s"><img src="/assets/imgs/page/homepage1/img-track2-6.png" alt="Nivia" /></div>
                                    <div className="wow fadeInUp img-3" data-wow-delay="0.4s"><img src="/assets/imgs/page/homepage1/img-track2-7.png" alt="Nivia" /></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}