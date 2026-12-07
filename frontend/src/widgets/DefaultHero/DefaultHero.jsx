import './DefaultHero.css'


const DefaultHero = ({ video, title, sub_title, data, second, image }) => {
    return (
        <section className="default-hero-section">

            <div className={second ? "default-hero-section-video-container-height100" : "default-hero-section-video-container"}>

                {image 
                    ?
                        <img className="default-hero-image" src={image} alt="" />
                    :
                        <video
                            src={video}
                            autoPlay
                            muted
                            loop
                            playsInline
                            className="default-hero-video"
                        />
                }

            </div>

            <div className="default-hero-section-content main-padding">

                <div className={second ? "default-hero-section-content-top-text default-hero-section-content-top-text2" : "default-hero-section-content-top-text"}>
                    <h1 className='font-size-1-7'>{title}</h1>
                    <h2 className='font-size-1'>{sub_title}</h2>
                </div>

                {data 
                    ? 
                        <div className="default-hero-section-content-bottom-text">
                            {data.map((item) => (
                                <div className='default-hero-section-content-bottom-text-item'>
                                    <h3 className='font-size-0-7'>{item.title}</h3>
                                    <p className='font-size-0-5'>{item.description}</p>
                                </div>
                            ))}
                        </div>
                    : 
                        null
                }

                
                
            </div>
            
        </section>
    )
}

export default DefaultHero