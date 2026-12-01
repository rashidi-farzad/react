import "./App.css";
import { useState } from "react";
function App() {
  const [city, setCity] = useState("");
  const [cityTempData, setCityTempData] = useState({});

  const cities = [
    {
      id: 1,
      city: "تهران",
      temperature: 18,
      description: "آفتابی",
    },
    {
      id: 2,
      city: "تبریز",
      temperature: 10,
      description: "نیمه ابری",
    },
    {
      id: 3,
      city: "اصفهان",
      temperature: 22,
      description: "صاف",
    },
    {
      id: 4,
      city: "شیراز",
      temperature: 25,
      description: "آفتابی",
    },
    {
      id: 5,
      city: "مشهد",
      temperature: 14,
      description: "ابری",
    },
    {
      id: 6,
      city: "رشت",
      temperature: 16,
      description: "بارانی",
    },
    {
      id: 7,
      city: "اهواز",
      temperature: 29,
      description: "آفتابی",
    },
    {
      id: 8,
      city: "کرمان",
      temperature: 20,
      description: "صاف",
    },
    {
      id: 9,
      city: "یزد",
      temperature: 24,
      description: "صاف",
    },
    {
      id: 10,
      city: "اردبیل",
      temperature: 7,
      description: "بارانی",
    },
  ];

  const showTempHandler = () => {
    const cityTemp = cities.find((item) => item.city === city);
    if (cityTemp) {
      setCityTempData(cityTemp);
    } else {
      setCityTempData(null);
    }
  };

  return (
    <article id="weather-card">
      <header className="" id="weather-card.header">
        <div id="city-name">ایران، تبریز</div>
        <div className="temp-parent">
          <span id="symbol"> C </span>
          <span id="temperature"> 25 </span>
        </div>
        <div id="desc">تقریبا ابری - احتمال بارش</div>
        <div id="search-field">
          <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            type="text"
            placeholder="نام شهر خود را جستجو کنید ..."
            id="search-input"
            className="w-full h-10 bg-black"
          />
          <button id="search-btn" onClick={showTempHandler}>
            جستجو
          </button>
        </div>
      </header>
      <main>
        <div id="in-hours">
          <article className="hourly-card">
            <p className="hour">16:00</p>
            <img src="./public/images/sunny.png" />
            <p className="hour-temp">27C</p>
          </article>
          <article className="hourly-card">
            <p className="hour">16:00</p>
            <img src="./public/images/rainy.png" />
            <p className="hour-temp">27C</p>
          </article>
          <article className="hourly-card">
            <p className="hour">16:00</p>
            <img src="./public/images/sunny.png" />
            <p className="hour-temp">27C</p>
          </article>
          <article className="hourly-card">
            <p className="hour">16:00</p>
            <img src="./public/images/sunny.png" />
            <p className="hour-temp">27C</p>
          </article>
        </div>
      </main>
      <footer id="daily-section">
        <article className="daily-card">
          <p className="daily-date">07/12</p>
          <p className="dayly-day">TUE</p>
          <img src="./public/images/rainy.png" alt="Weather" />
          <p className="daily-temp">32C</p>
        </article>
        <article className="daily-card">
          <p className="daily-date">07/12</p>
          <p className="dayly-day">TUE</p>
          <img src="./public/images/rainy.png" alt="Weather" />
          <p className="daily-temp">32C</p>
        </article>
        <article className="daily-card">
          <p className="daily-date">07/12</p>
          <p className="dayly-day">TUE</p>
          <img src="./public/images/rainy.png" alt="Weather" />
          <p className="daily-temp">32C</p>
        </article>
        <article className="daily-card">
          <p className="daily-date">07/12</p>
          <p className="dayly-day">TUE</p>
          <img src="./public/images/rainy.png" alt="Weather" />
          <p className="daily-temp">32C</p>
        </article>
      </footer>
    </article>
  );
}

export default App;
