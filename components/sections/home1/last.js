import Faq from "@/components/sections/home1/faq"
import Blogs from "@/components/sections/home1/blogs"
import Link from 'next/link'

export default function Section14() {
    return (
        <>
            <Faq />
            <Blogs />
            <section className="section-box box-ready-started">
                <div className="w-full">
                    <div className="box-content-ready">
                        <h2 className="mb-20 text-48-semibold">Ready to get started?</h2>
                        <p className="text-lg neutral-700 mb-40">
                            Start conquering the heights of your business career with our
                            platform. Join the community of more than +5000 successful businesses.
                        </p>
                        <Link className="btn btn-brand-4"target="_blank" rel="noopener noreferrer"  href="https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ25Lkfhfy-PWdh1A0QqCqR4tfvQfbaz3mvxCOmGdjTv2qRRWXzwwDx2GxJQn6kEko2e_Nu52RLJ">
                            Get Started
                            <svg width={23} height={8} viewBox="0 0 23 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M22.5 3.99934L18.9791 0.478516V3.30642H0.5V4.69236H18.9791V7.52031L22.5 3.99934Z" fill="currentColor" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </section>
        </>
    )
}