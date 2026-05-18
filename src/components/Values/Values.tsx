import './Values.css'

const Values = () => {
  return (
    <section className="values">
      <p className="valuesLabel">(Values)</p>
      <div className="valuesGrid">
        <div className="valueCard">
          <h3>We cultivate hope</h3>
          <p>
            Our team in Davao City nurture a seed of hope with resilient farmers
            year long, helping them rise above poverty.
          </p>
        </div>
        <div className="valueCard">
          <h3>We deliver quality</h3>
          <p>
            Every coffee is selected, roasted and brewed honoring the quality
            the farmers have lovingly crafted.
          </p>
        </div>
        <div className="valueCard">
          <h3>We are farmers</h3>
          <p>
            As a farmer-led company, we embrace a distinctive approach on the
            industry from the source, which ignites innovation at every step of
            the chain.
          </p>
        </div>
      </div>
      <a href="#" className="readStoryLink">
        Read Our Story
        <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24">
          <path d="M14.5895 16.0032L5.98291 7.39664L7.39712 5.98242L16.0037 14.589V7.00324H18.0037V18.0032H7.00373V16.0032H14.5895Z" />
        </svg>
      </a>
    </section>
  )
}

export default Values
