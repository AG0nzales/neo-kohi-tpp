import './Blog.css'

const blogPosts = [
  {
    title: 'Why is Davao City coffee so special?',
    excerpt:
      'If you are a coffee lover, you have undoubtedly heard about specialty coffee from Davao City, Philippines. But have you ever wondered what makes it so special? What makes it globally recognized as one of the best coffees in the world?',
    author: 'John Trabelsi',
    role: 'COO, Q-Grader',
  },
  {
    title: 'What is Pineapple Fermentation?',
    excerpt:
      'Coffee fermented in pineapple? Oh, yes! And it is quite tasty too! The pineapple process brings many benefits to coffee fermentation. Adding fruit helps produce yeasts and microbiomes that develop complex flavors.',
    author: 'Daniel Palacio',
    role: 'Impact & Farm Innovation',
  },
]

const Blog = () => {
  return (
    <section className="blog">
      <div className="blogMarquee">
        <div className="blogMarqueeInner">
          <span className="blogMarqueeText">La Noticia</span>
          <span className="blogMarqueeText">La Noticia</span>
          <span className="blogMarqueeText">La Noticia</span>
          <span className="blogMarqueeText">La Noticia</span>
          <span className="blogMarqueeText">La Noticia</span>
          <span className="blogMarqueeText">La Noticia</span>
          <span className="blogMarqueeText">La Noticia</span>
          <span className="blogMarqueeText">La Noticia</span>
        </div>
      </div>

      <p className="blogLabel">(Recent Blogs)</p>

      <div className="blogGrid">
        {blogPosts.map((post) => (
          <article key={post.title} className="blogCard">
            <div className="blogCardImage">
              <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg, #2a1f0e 0%, #1a1a1a 100%)' }} />
            </div>
            <h3 className="blogCardTitle">{post.title}</h3>
            <p className="blogCardExcerpt">{post.excerpt}</p>
            <div className="blogCardAuthor">
              <div className="blogCardAuthorAvatar">
                <div style={{ width: '100%', height: '100%', background: '#2a2a2a' }} />
              </div>
              <div className="blogCardAuthorInfo">
                <span className="blogCardAuthorName">{post.author}</span>
                <span className="blogCardAuthorRole">{post.role}</span>
              </div>
            </div>
          </article>
        ))}
      </div>

      <a href="#" className="readBlogLink">
        Read Blog
        <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24">
          <path d="M14.5895 16.0032L5.98291 7.39664L7.39712 5.98242L16.0037 14.589V7.00324H18.0037V18.0032H7.00373V16.0032H14.5895Z" />
        </svg>
      </a>
    </section>
  )
}

export default Blog
