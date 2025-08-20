// Note: 'next/link' is not available in this environment. Standard <a> tags are used.
// FIX: Added a <style> tag to ensure animations work without Tailwind CSS configuration.

export default function Hero() {
    return (
        <>
            <style>{`
                /* Style for the main "Free Strategy Call" button */
                .animated-strategy-button {
                    /* Ensures smooth transition for the transform property */
                    transition: transform 0.3s ease-in-out;
                    display: inline-flex; /* Helps align icon and text */
                    align-items: center;
                }
                .animated-strategy-button:hover {
                    /* On hover, scale the button up and move it slightly up */
                    transform: scale(1.05) translateY(-2px);
                }

                /* Style for the arrow icon inside the button */
                .animated-arrow-icon {
                    /* Ensures smooth transition for the icon's movement */
                    transition: transform 0.3s ease-in-out;
                    margin-left: 8px; /* Adds some space between text and icon */
                }
                .animated-strategy-button:hover .animated-arrow-icon {
                    /* On parent hover, move the icon up and to the right */
                    transform: translateX(2px) translateY(-2px);
                }

                /* Style for the top "AI analytics" button */
                 .animated-analytics-button {
                    display: inline-flex;
                    align-items: center;
                }
                .animated-analytics-icon {
                    transition: transform 0.3s ease-in-out;
                    margin-left: 8px;
                }
                .animated-analytics-button:hover .animated-analytics-icon {
                    transform: translateX(3px);
                }
            `}</style>
            <section className="section-box">
                <div className="banner-hero hero-5">
                    <div className="banner-image-main">
                        <div className="img-bg" />
                        <div className="blur-bg blur-move" />
                    </div>
                    <div className="banner-inner-top">
                        <div className="container">
                            <div className="box-banner-left pt-20">
                                {/* UPDATED: Added a custom class for CSS targeting */}
                                <a className="btn btn-brand-5-new animated-analytics-button" href="#">
                                    <span>New</span>AI analytics 3.0
                                    {/* UPDATED: Added a custom class for CSS targeting */}
                                    <svg className="animated-analytics-icon" xmlns="http://www.w3.org/2000/svg" width={22} height={22} viewBox="0 0 22 22" fill="none">
                                        <path d="M22 11.0003L18.4791 7.47949V10.3074H0V11.6933H18.4791V14.5213L22 11.0003Z" fill="currentColor" />
                                    </svg>
                                </a>
                                <h1 className="display-2 mb-30 mt-25 neutral-0 pt-20">
                                    Get the insights you need to improve your business
                                </h1>
                                <p className="text-lg neutral-500 mb-55">
                                    Use our analytics, reporting, and AI-assisted optimization tools to monitor trends, track performance, and create better campaigns that reach more customers likely to engage and convert.
                                </p>
                                <div className="header-right">
                                    {/* UPDATED: Replaced Tailwind animation classes with a single custom class */}
                                    <a className="btn btn-brand-4-medium animated-strategy-button" href="#">Free Strategy Call
                                        {/* UPDATED: Replaced Tailwind animation classes with a single custom class */}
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
                                    Join thousands of users in using
                                    <br className="d-none d-md-block" />
                                    the Nivia platform!
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
