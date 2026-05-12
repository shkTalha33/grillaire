export default function Offer() {
  return (
    <section id="offer" style={{ backgroundImage: "url('/images/bg-offer.png')" }}>
      <div className="overlay ptb-100">
        <div className="wrapper">
          <span className="suptitle">Special Offer</span>
          <h2>Grand Italiano Pizza<br />30% off friday only</h2>
          <a className="popup" href="#book-a-table">book a table</a>
        </div>
        {/*/.wrapper*/}
      </div>
    </section>
  );
}
