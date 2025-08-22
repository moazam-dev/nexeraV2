import CounterUp from '@/components/elements/CounterUp'


export default function Section9() {
    return (
        <>

            <section className="section-box box-why-trusted box-why-trusted-black">
                <div className="container">
                    <div className="row align-items-end">
                        <div className="col-lg-4 mb-30">
                            <h2 className="text-32-bold">See why we are<br className="d-none d-lg-block" /> trusted the world over
                            </h2>
                        </div>
                        <div className="col-lg-8 mb-30">
                            <div className="box-numbers">
                                <div className="item-number">
                                    <h3 className="heading-2"><CounterUp count={50} />+</h3>
                                    <p className="text-xl neutral-700">Businesses <br/> Helped</p>
                                </div>
                                <div className="item-number">
                                    <h3 className="heading-2"><CounterUp count={5} />+</h3>
                                    <p className="text-xl neutral-700">Countries <br/> Served</p>
                                </div>
                                <div className="item-number">
                                    <h3 className="heading-2">100%</h3>
                                    <p className="text-xl neutral-700">Outcome <br/> Driven</p>
                                </div>
                                <div className="item-number">
                                    <h3 className="heading-2">&infin;</h3>
                                    <p className="text-xl neutral-700">Client<br/> Satisfaction </p>
                                </div>
                            </div>
                        </div >
                    </div >
                </div >
            </section >
        </>
    )
}
