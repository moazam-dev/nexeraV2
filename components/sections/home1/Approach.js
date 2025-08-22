import Link from 'next/link'

export default function Section4() {
    return (
        <>

            <section className="section-box box-all-in-one pb-0">
                <div className="container">
                    <div className="row align-items-end">
                        <div className="col-lg-7 mb-25">
                            <h2 className="display-2 neutral-1000">Growth, Development,  Automation. All-in-one</h2>
                        </div>
                        <div className="col-lg-5 mb-30">
                            <h5 className="heading-5 neutral-700">
                                Elevate your business with complete digital packages — websites, branding, marketing, and automation built for measurable growth.
                            </h5>
                        </div>
                    </div>
                    <div className="row mt-40">
                        <div className="col-lg-5">
                            <div className="card-design">
                                <div className="card-image"><img alt="Nivia" src="/assets/imgs/page/homepage6/ready.png" /></div>
                                <div className="card-info">
                                    <h3 className="heading-2 mb-30">Ready to Launch</h3>
                                    <p className="heading-5 card-desc">
                                        Start strong with a complete package — website, brand, and strategy designed to perform from day one.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-7">
                            <div className="card-design card-design-style2">
                                <div className="card-image"><img alt="Nivia" src="/assets/imgs/page/homepage6/integration.png" /></div>
                                <div className="card-info">
                                    <h3 className="heading-2 mb-30">
                                        AI-powered solutions and automation that save time and accelerate growth.
                                    </h3>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-4 col-lg-6">
                            <div className="card-design card-design-style3">
                                <div className="card-image"><img alt="Nivia" src="/assets/imgs/page/homepage6/fast.png" /></div>
                                <div className="card-info">
                                    <h3 className="heading-3 mb-30">Lightning-Fast Performance</h3>
                                    <p className="heading-5 card-desc">
                                        Enjoy fast-loading platforms optimized for conversions, engagement, and higher revenue.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-4 col-lg-6">
                            <div className="card-design card-design-style4">
                                <div className="card-image"><img alt="Nivia" src="/assets/imgs/page/homepage6/design.png" /></div>
                                <div className="card-info">
                                    <h3 className="heading-3 mb-30">Professional <br/> Design</h3>
                                    <p className="heading-5 card-desc">
                                        Stand out with designs that combine creativity, strategy, and results-driven execution.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-4 col-lg-6">
                            <div className="card-design card-design-style5">
                                <div className="card-image"><img alt="Nivia" src="/assets/imgs/page/homepage6/power.png" /></div>
                                <div className="card-info">
                                    <p className="heading-3 card-desc">
                                       Connect your business with CRMs and third party tools that scale effortlessly. 
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="text-center">
                        <h4>
                            Boost your results with Nexera.<br className="d-none d-lg-block" />
                            <Link className="link-green" href="/contact">Contact us today for a free quote.</Link>
                        </h4>
                    </div>
                </div>
            </section>
        </>
    )
}