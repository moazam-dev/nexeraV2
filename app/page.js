import Layout from "@/components/layout/Layout"
import Hero from "@/components/sections/home1/Hero"
import LogoBar from "@/components/sections/home1/LogoBar"
import Progress from "@/components/sections/home1/progress"
import Services from "@/components/sections/home1/Services"
import Process from "@/components/sections/home1/process"
import Approach from "@/components/sections/home1/Approach"
import Statbar from "@/components/sections/home1/statbar"
import PaymentPlan from "@/components/sections/home1/paymentPlan"
// import Faq from "@/components/sections/home1/faq"
// import Testimonials from "@/components/sections/home1/testimonials"
// import Blogs from "@/components/sections/home1/blogs"
import Last from "@/components/sections/home1/last"

export default function Home() {
    return (
        <Layout headerStyle={1} footerStyle={1}>
            <Hero />
            <LogoBar />
            <Progress />
            <Services />
            <Process />
            <Approach />
            <Statbar />
            <PaymentPlan />
            {/* <Faq /> */}
            {/* <Testimonials /> */}
            {/* <Blogs /> */}
            <Last />
        </Layout>
    )
}