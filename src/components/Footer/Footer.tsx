import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footerContainer">
        <div className="footerGrid">
          <div className="footerColumn">
            <h3>(Connect)</h3>
            <div className="footerSocial">
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footerSocialLink"
              >
                TikTok
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footerSocialLink"
              >
                Instagram
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footerSocialLink"
              >
                Youtube
              </a>
            </div>
            <a href="mailto:hello@neokohi.com" className="footerEmail">
              Email Us
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M14.5895 16.0032L5.98291 7.39664L7.39712 5.98242L16.0037 14.589V7.00324H18.0037V18.0032H7.00373V16.0032H14.5895Z" />
              </svg>
            </a>
          </div>

          <div className="footerColumn">
            <h3>(Shop)</h3>
            <ul>
              <li>
                <a href="#">Coffees</a>
              </li>
              <li>
                <a href="#">Our Story</a>
              </li>
              <li>
                <a href="#">Wholesale</a>
              </li>
              <li>
                <a href="#">Production</a>
              </li>
            </ul>
          </div>

          <div className="footerColumn">
            <h3>Mission &amp; Impact</h3>
            <ul>
              <li>
                <a href="#">Impact Fund — Donate</a>
              </li>
              <li>
                <a href="#">Green Coffee — Buy</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footerBottom">
          <span className="footerCopyright">
            &copy; {new Date().getFullYear()} Neo Kohi. Joshua Gnzls
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
