import Sec1 from '@/components/sections/home2/Section1'
import Sec2 from '@/components/sections/home2/Section3'
import Last from '@/components/sections/home1/last'
import CounterUp from '@/components/elements/CounterUp'
import ResizeContainer from '@/components/elements/ResizeContainer'
import VideoPopup from '@/components/elements/VideoPopup'
import Layout from "@/components/layout/Layout"
import NewsSlider from '@/components/slider/NewsSlider'
import OfficeSlider from '@/components/slider/OfficeSlider'
import Team2Slider from '@/components/slider/Team2Slider'
import Link from 'next/link'

export default function About() {
    return (
        <Layout>
            <Sec1 />
            <Sec2 />
            <section className="section-box box-our-offices">
                <div className="container">
                    <div className="row align-items-end">
                        <div className="col-lg-8">
                            <h2 className="neutral-0">Our offices </h2>
                        </div>
                        <div className="col-lg-4">
                            <div className="box-button-slider box-button-slider-black">
                                <div className="swiper-button-prev swiper-button-prev-testimonials swiper-button-prev-3">
                                    <svg width={16} height={16} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M6.66667 3.33398L2 8.00065M2 8.00065L6.66667 12.6673M2 8.00065H14" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <div className="swiper-button-next swiper-button-next-testimonials swiper-button-next-3">
                                    <svg width={16} height={16} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M9.33333 3.33398L14 8.00065M14 8.00065L9.33333 12.6673M14 8.00065H2" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="box-swiper mt-45">
                        <div className="swiper-container swiper-group-1">
                            <OfficeSlider />
                        </div>
                    </div>
                </div>
            </section>
            <section className="section-box box-prepared-section">
                <div className="container">
                    <div className="row align-items-end">
                        <div className="col-lg-6 mb-30">
                            <h2 className="heading-2">When you are more prepared, your future will be brighter</h2>
                        </div>
                        <div className="col-lg-6 mb-30">
                            <h6 className="neutral-500">Since 2010 we’ve been working with amazing organisations to create
                                meaningful impact and compelling experiences.</h6>
                        </div>
                    </div>
                    <div className="row mt-45">
                        <div className="col-lg-4">
                            <div className="card-feature-2 card-feature-list">
                                <div className="card-image"><img src="/assets/imgs/page/homepage3/marketing.svg" alt="Marketing" /></div>
                                <div className="card-info"><Link href="#">
                                    <h3 className="text-22-bold">Our philosophy</h3>
                                    <p className="text-lg neutral-500">We also know that with all our wellness initiatives,
                                        customer value and service, our doors to the community.</p>
                                </Link></div>
                            </div>
                        </div>
                        <div className="col-lg-4">
                            <div className="card-feature-2 card-feature-list">
                                <div className="card-image"><img src="/assets/imgs/page/homepage3/digital.svg" alt="Digital" /></div>
                                <div className="card-info"><Link href="#">
                                    <h3 className="text-22-bold">Our Mission</h3>
                                    <p className="text-lg neutral-500">Our mission, and our vision, is our mission. We are
                                        here to support and encourage individuals in their journey.</p>
                                </Link></div>
                            </div>
                        </div>
                        <div className="col-lg-4">
                            <div className="card-feature-2 card-feature-list">
                                <div className="card-image"><img src="/assets/imgs/page/homepage3/product.svg" alt="Product" /></div>
                                <div className="card-info"><Link href="#">
                                    <h3 className="text-22-bold">Our Identity</h3>
                                    <p className="text-lg neutral-500">Our commitment to our clients is key to our success.
                                        We make it a point to meet with our clients to make sure.</p>
                                </Link></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>            
            <section className="section-box wow animate__animated animate__fadeIn box-our-team-2">
                <div className="box-our-team-2-inner">
                    <div className="container">
                        <div className="text-center"><Link className="btn btn-brand-4-sm" href="#">Our people</Link>
                            <h2 className="mb-20 mt-20">Meet Our Team</h2>
                            <p className="text-md neutral-500">This is our team, a lot of smiling happy people who work hard
                                to<br className="d-none d-lg-block" />empower your teams.</p>
                        </div>
                        <div className="box-swiper mt-60">
                            <Team2Slider />
                        </div>
                    </div>
                </div>
            </section>
            <section className="section-box box-why-trusted box-why-trusted-white">
                <div className="container">
                    <div className="row align-items-end">
                        <div className="col-lg-4 mb-30">
                            <h2 className="text-32-bold">See why we are<br className="d-none d-lg-block" /> trusted the world over
                            </h2>
                        </div>
                        <div className="col-lg-8 mb-30">
                            <div className="box-numbers">
                                <div className="item-number">
                                    <h3 className="heading-2"><CounterUp count={469} />k</h3>
                                    <p className="text-xl neutral-700">Social followers</p>
                                </div>
                                <div className="item-number">
                                    <h3 className="heading-2"><CounterUp count={25} />k+</h3>
                                    <p className="text-xl neutral-700">Happy Clients</p>
                                </div>
                                <div className="item-number">
                                    <h3 className="heading-2"><CounterUp count={756} />+</h3>
                                    <p className="text-xl neutral-700">Projects Done</p>
                                </div>
                                <div className="item-number">
                                    <h3 className="heading-2"><CounterUp count={100} />+</h3>
                                    <p className="text-xl neutral-700">Global branches</p>
                                </div>
                            </div>
                        </div >
                    </div >
                </div >
            </section >
            <section className="section-box box-get-touch-section pb-70">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6">
                            <div className="box-image-get-touch">
                                <span className="setup"><img src="/assets/imgs/page/about/setup.png" alt="Nivia" /></span>
                                <span className="icon-1"><img src="/assets/imgs/page/about/icon.png" alt="Nivia" /></span>
                                <img src="/assets/imgs/page/about/img-touch.png" alt="Nivia" />
                            </div>
                        </div>
                        <div className="col-lg-6"><Link className="btn btn-brand-4-sm" href="#">Contact Us</Link>
                            <h2 className="mb-20 mt-20">Get in Touch</h2>
                            <p className="text-md neutral-700">Contact us below and we will get back to you shortly.</p>
                            <div className="block-form-contact mt-45">
                                <form action="#">
                                    <div className="form-group">
                                        <label htmlFor="fullname">
                                            Your Name *</label>
                                        <input className="form-control" type="text" placeholder="Name" />
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="fullname">
                                            Your Email *</label>
                                        <input className="form-control" type="text" placeholder="email@website.com" />
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="fullname">
                                            Message *</label>
                                        <textarea className="form-control" rows={7} placeholder="How can we help you?" />
                                    </div>
                                    <div className="form-group">
                                        <button className="btn btn-black btn-rounded" type="submit">Send Message
                                            <svg width={22} height={8} viewBox="0 0 22 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M22 3.99934L18.4791 0.478516V3.30642H0V4.69236H18.4791V7.52031L22 3.99934Z" fill="currentColor" />
                                            </svg>
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <Last />
        </Layout>
    )
}