import "./App.css";
function App() {
  return (
    <div>
      <div id="root">
        <article id="weather-card">
          <header class="" id="weather-card.header">
            <div id="city-name">ایران، تبریز</div>
            <div class="temp-parent">
              <span id="symbol"> C </span>
              <span id="temperature"> 25 </span>
            </div>
            <div id="desc">تقریبا ابری - احتمال بارش</div>
            <div id="search-field">
              <input
                type="text"
                placeholder="نام شهر خود را جستجو کنید ..."
                id="search-input"
                class="w-full h-10 bg-black"
              />
              <button id="search-btn">جستجو</button>
            </div>
          </header>
          <main>
            <div id="in-hours">
              <article class="hourly-card">
                <p class="hour">16:00</p>
                <img src="./public/images/sunny.png" />
                <p class="hour-temp">27C</p>
              </article>
              <article class="hourly-card">
                <p class="hour">16:00</p>
                <img src="./public/images/rainy.png" />
                <p class="hour-temp">27C</p>
              </article>
              <article class="hourly-card">
                <p class="hour">16:00</p>
                <img src="./public/images/sunny.png" />
                <p class="hour-temp">27C</p>
              </article>
              <article class="hourly-card">
                <p class="hour">16:00</p>
                <img src="./public/images/sunny.png" />
                <p class="hour-temp">27C</p>
              </article>
            </div>
          </main>
          <footer id="daily-section">
            <article class="daily-card">
              <p class="daily-date">07/12</p>
              <p class="dayly-day">TUE</p>
              <img src="./public/images/rainy.png" alt="Weather" />
              <p class="daily-temp">32C</p>
            </article>
            <article class="daily-card">
              <p class="daily-date">07/12</p>
              <p class="dayly-day">TUE</p>
              <img src="./public/images/rainy.png" alt="Weather" />
              <p class="daily-temp">32C</p>
            </article>
            <article class="daily-card">
              <p class="daily-date">07/12</p>
              <p class="dayly-day">TUE</p>
              <img src="./public/images/rainy.png" alt="Weather" />
              <p class="daily-temp">32C</p>
            </article>
            <article class="daily-card">
              <p class="daily-date">07/12</p>
              <p class="dayly-day">TUE</p>
              <img src="./public/images/rainy.png" alt="Weather" />
              <p class="daily-temp">32C</p>
            </article>
          </footer>
        </article>
      </div>

      <div id="modal-screen" class="hide">
        <div id="modal-content">
          <div id="danger-icon">
            <i class="fa-solid fa-exclamation"></i>
          </div>
          <p id="modal-title">یافت نشد !</p>
          <p id="modal-caption">متاسفانه شهر مدنظر شما پیدا نشد !</p>

          <div id="modal-footer">
            <button id="close-btn">تایید</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
