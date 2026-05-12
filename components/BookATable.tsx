'use client';

import { useState, useRef } from 'react';

export default function BookATable() {
  const [nameguest, setNameguest] = useState('');
  const [phoneguest, setPhoneguest] = useState('');
  const [nameError, setNameError] = useState(false);
  const [phoneError, setPhoneError] = useState(false);
  const [resultMsg, setResultMsg] = useState<{ type: 'error' | 'send'; text: string } | null>(null);

  const handleSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    // Reset errors
    setNameError(false);
    setPhoneError(false);
    setResultMsg(null);

    if (nameguest === '' && phoneguest !== '') {
      setNameError(true);
      setResultMsg({ type: 'error', text: '"Name" field is required.' });
      return;
    }
    if (phoneguest === '' && nameguest !== '') {
      setPhoneError(true);
      setResultMsg({ type: 'error', text: '"Phone" field is required.' });
      return;
    }
    if (nameguest === '' && phoneguest === '') {
      setNameError(true);
      setPhoneError(true);
      setResultMsg({ type: 'error', text: '"Name" and "Phone" fields are required.' });
      return;
    }

    // ⚠ CONVERSION NOTE: The original AJAX call posts to '../booking.php' which is a
    // server-side backend not included in the HTTrack mirror. The AJAX call is preserved
    // below but will need a real backend endpoint to function.
    const $ = (window as any).$;
    if ($) {
      const month = $('.ui-datepicker-month').text();
      const year  = $('.ui-datepicker-year').text();
      const qtyguest        = $('select[name="qtyguest"]').val();
      const timereservation = $('select[name="timereservation"]').val();

      $.ajax({
        url: '../booking.php',
        type: 'POST',
        data: { month, year, qtyguest, timereservation, nameguest, phoneguest },
        dataType: 'html',
        success: (data: string) => {
          if (data === 'send') {
            setResultMsg({ type: 'send', text: 'Thanks for booking. We will contact you shortly.' });
            setNameguest('');
            setPhoneguest('');
          }
        },
      });
    }
  };

  return (
    <section id="book-a-table">
      <div className="wrapper ptb-100">
        <span className="suptitle">Reservations</span>
        <h2>Book a table</h2>
        <form>
          <div className="booking-input flex-row">
            <div>
              <div id="datepicker"></div>
            </div>
            <div>
              <div className="wrapp-input">
                <select id="person" name="qtyguest">
                  <option value="1">1 Person</option>
                  <option value="2" defaultValue="selected">2 People</option>
                  <option value="3">3 People</option>
                  <option value="4">4 People</option>
                  <option value="5">5 People</option>
                  <option value="6">6 People</option>
                </select>
              </div>
              {/*/.wrapp-input*/}
              <div className="wrapp-input">
                <select id="time" name="timereservation">
                  <option value="6:00am">6:00 am</option>
                  <option value="7:00am">7:00 am</option>
                  <option value="8:00am">8:00 am</option>
                  <option value="9:00am">9:00 am</option>
                  <option value="10:00am">10:00 am</option>
                  <option value="11:00am">11:00 am</option>
                  <option value="12:00pm">12:00 pm</option>
                  <option value="1:00pm">1:00 pm</option>
                  <option value="2:00pm">2:00 pm</option>
                  <option value="3:00pm">3:00 pm</option>
                  <option value="4:00pm">4:00 pm</option>
                  <option value="5:00pm">5:00 pm</option>
                  <option value="6:00pm">6:00 pm</option>
                  <option value="7:00pm">7:00 pm</option>
                  <option value="8:00pm">8:00 pm</option>
                  <option value="9:00pm">9:00 pm</option>
                  <option value="10:00pm">10:00 pm</option>
                  <option value="11:00pm">11:00 pm</option>
                </select>
              </div>
              {/*/.wrapp-input*/}
              <div className="wrapp-input">
                <input
                  type="text"
                  name="nameguest"
                  placeholder="Name"
                  value={nameguest}
                  onChange={(e) => { setNameguest(e.target.value); setNameError(false); setResultMsg(null); }}
                  style={nameError ? { border: '1px solid #f00' } : {}}
                />
              </div>
              <div className="wrapp-input">
                <input
                  type="text"
                  name="phoneguest"
                  placeholder="Phone"
                  value={phoneguest}
                  onChange={(e) => { setPhoneguest(e.target.value); setPhoneError(false); setResultMsg(null); }}
                  style={phoneError ? { border: '1px solid #f00' } : {}}
                />
              </div>
              {/*/.wrapp-input*/}
              <button id="btn" type="submit" name="reservation" onClick={handleSubmit}>reservation</button>
              {resultMsg && (
                <p className="result" style={{ display: 'block', marginTop: '20px' }}>
                  <span className={resultMsg.type}>{resultMsg.text}</span>
                </p>
              )}
            </div>
          </div>
          {/*/.booking-input*/}
        </form>
      </div>
    </section>
  );
}
