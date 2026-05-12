export default function Gallery() {
  return (
    <section id="gallery" style={{ backgroundImage: "url('/images/bg-food-dark.png')" }}>
      <div className="wrapper ptb-100">
        <span className="suptitle">Few words about us</span>
        <h2>Gallery</h2>
        <div className="wrapper gallery-item flex-row">
          <div className="gallery-single">
            <a className="image-popup-no-margins" href="/images/gallery1.jpg">
              <img src="/images/gallery1.jpg" alt="" />
              <div className="pos-ab gallery-text">
                <h3>Grilled salmon</h3>
                <p className="gallery-ingredients">Lorem, ipsum, dolor, sit amet.</p>
              </div>
              {/*/.gallery-text*/}
            </a>
          </div>
          {/*/.gallery-single*/}
          <div className="gallery-single">
            <a className="image-popup-no-margins" href="/images/gallery2.jpg">
              <img src="/images/gallery2.jpg" alt="" />
              <div className="pos-ab gallery-text">
                <h3>Beef &amp; Sausage kebabs</h3>
                <p className="gallery-ingredients">Lorem, ipsum, dolor, sit amet.</p>
              </div>
              {/*/.gallery-text*/}
            </a>
          </div>
          {/*/.gallery-single*/}
          <div className="gallery-single">
            <a className="image-popup-no-margins" href="/images/gallery3.jpg">
              <img src="/images/gallery3.jpg" alt="" />
              <div className="pos-ab gallery-text">
                <h3>Grilled potatoes</h3>
                <p className="gallery-ingredients">Lorem, ipsum, dolor, sit amet.</p>
              </div>
              {/*/.gallery-text*/}
            </a>
          </div>
          {/*/.gallery-single*/}
          <div className="gallery-single">
            <a className="image-popup-no-margins" href="/images/gallery4.jpg">
              <img src="/images/gallery4.jpg" alt="" />
              <div className="pos-ab gallery-text">
                <h3>Grilled buffalo wings</h3>
                <p className="gallery-ingredients">Lorem, ipsum, dolor, sit amet.</p>
              </div>
              {/*/.gallery-text*/}
            </a>
          </div>
          {/*/.gallery-single*/}
          <div className="gallery-single">
            <a className="image-popup-no-margins" href="/images/gallery5.jpg">
              <img src="/images/gallery5.jpg" alt="" />
              <div className="pos-ab gallery-text">
                <h3>Grilled pork chips</h3>
                <p className="gallery-ingredients">Lorem, ipsum, dolor, sit amet.</p>
              </div>
              {/*/.gallery-text*/}
            </a>
          </div>
          {/*/.gallery-single*/}
          <div className="gallery-single">
            <a className="image-popup-no-margins" href="/images/gallery6.jpg">
              <img src="/images/gallery6.jpg" alt="" />
              <div className="pos-ab gallery-text">
                <h3>Grilled pork chips</h3>
                <p className="gallery-ingredients">Lorem, ipsum, dolor, sit amet.</p>
              </div>
              {/*/.gallery-text*/}
            </a>
          </div>
          {/*/.gallery-single*/}
        </div>
        {/*/.gallery-item*/}
      </div>
      {/*/.wrapper*/}
    </section>
  );
}
