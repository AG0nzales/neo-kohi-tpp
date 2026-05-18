import './Hero.css'

const Hero = () => {
  return (
    <section className="hero">
      <div className="heroPaddingGlobal">
        <div className="heroPaddingTop">
          <div className="heroPaddingBottom">
            <div className="heroMarginBottom">
              <h1 className="heroTitle">Quality born from impact.</h1>
            </div>
            <div className="heroGrid">
              <span className="heroSubtitle">(Specialty Coffee from Davao City, Philippines)</span>
              <div className="heroScrollWrapper">
                <a href="#about" className="scrollDown">
                  <span className="scrollDownIconWrapper">
                    <span className="scrollDownIcon">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M14.5895 16.0032L5.98291 7.39664L7.39712 5.98242L16.0037 14.589V7.00324H18.0037V18.0032H7.00373V16.0032H14.5895Z" />
                      </svg>
                    </span>
                  </span>
                  <span className="scrollDownText">Scroll down</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
