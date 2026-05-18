import './Pillars.css'

const pillars = [
  {
    title: 'Quality',
    description:
      'Our coffee collection is skillfully produced by farmers, with our support and guidance, following a model where specialty quality is a direct result of positive impact.',
  },
  {
    title: 'Impact',
    description:
      'Our focus is on struggling farmers, rewarding their hard work with up to 250% above fair trade pricing. We provide them insightful guidance on reinvesting into elevating their coffees quality.',
  },
  {
    title: 'Sustainability',
    description:
      "Whether it's our pioneering farms in Davao City or our approach to compostable packaging, we continually strive for increased sustainability throughout every stage of our coffee distribution processes.",
  },
  {
    title: 'Service',
    description:
      'A lot of hard work is invested in bringing our coffee collection to life, and we are firmly committed to our service responsibilities to both you and our hardworking farmers.',
  },
]

const Pillars = () => {
  return (
    <section className="pillars">
      <div className="pillarsContainer">
        <p className="pillarsLabel">(Values)</p>
        <div className="pillarsGrid">
          {pillars.map((pillar) => (
            <div key={pillar.title} className="pillarCard">
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Pillars
