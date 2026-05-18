import './Products.css'

const products = [
  {
    name: 'Armonia',
    flavor: 'Cherry - Almond - Fudge',
    price: 1250,
    color: '#3a2a1a',
  },
  {
    name: 'Contento',
    flavor: 'Chocolate - Lavender - White Peach',
    price: 1195,
    color: '#2a2015',
  },
  {
    name: 'Felicidad',
    flavor: 'Pecan - Creamy - Milk Chocolate',
    price: 1195,
    color: '#1e2520',
  },
]

const Products = () => {
  return (
    <section className="products">
      <div className="productsMarquee">
        <div className="productsMarqueeInner">
          <span className="productsMarqueeText">The Farmers</span>
          <span className="productsMarqueeText">The Farmers</span>
          <span className="productsMarqueeText">The Farmers</span>
          <span className="productsMarqueeText">The Farmers</span>
          <span className="productsMarqueeText">The Farmers</span>
          <span className="productsMarqueeText">The Farmers</span>
          <span className="productsMarqueeText">The Farmers</span>
          <span className="productsMarqueeText">The Farmers</span>
        </div>
      </div>

      <p className="productsLabel">(Featured Coffees)</p>

      <div className="productsGrid">
        {products.map((product) => (
          <div key={product.name} className="productCard">
            <div className="productCardImage">
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  background: `linear-gradient(135deg, ${product.color} 0%, #0a0a0a 100%)`,
                }}
              />
            </div>
            <h3 className="productCardTitle">{product.name}</h3>
            <p className="productCardFlavor">{product.flavor}</p>
            <span className="productCardPrice">₱{product.price.toLocaleString()}.00</span>
          </div>
        ))}
      </div>

      <a href="#" className="shopCoffeesLink">
        Shop Coffees
        <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24">
          <path d="M14.5895 16.0032L5.98291 7.39664L7.39712 5.98242L16.0037 14.589V7.00324H18.0037V18.0032H7.00373V16.0032H14.5895Z" />
        </svg>
      </a>
    </section>
  )
}

export default Products
