import { useState } from "react";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import "./App.css";
import Article from "./components/Article/Article";

function App() {
  // const articles = [
  //   {
  //     id: 1,
  //     title: "ساخت اولین پروژه رزومه‌ای با پایتون: قدم‌به‌قدم تا موفقیت",
  //     author: "سعیدی‌راد",
  //     img: "/images/clay-banks-cReV-cbE2L4-unsplash.jpg",
  //     price: 0,
  //   },
  //   {
  //     id: 2,
  //     title: "ساخت اولین پروژه رزومه‌ای با React: قدم‌به‌قدم تا موفقیت",
  //     author: "قدیر یلمه",
  //     img: "/images/snowy.jpg",
  //     price: 0,
  //   },
  //   {
  //     id: 3,
  //     title: "توسعه کامپوننت های اصولی برای React",
  //     author: "سعیدی‌راد",
  //     img: "/images/clay-banks-cReV-cbE2L4-unsplash.jpg",
  //     price: 25_000,
  //   },
  //   {
  //     id: 4,
  //     title: "5 نکته مهم و تجربی برای React",
  //     author: "عبادی",
  //     img: "/images/snowy.jpg",
  //     price: 32_000,
  //   },
  //   {
  //     id: 5,
  //     title: "برنامه نویسی در عصر هوش مصنوعی",
  //     author: "خندقی",
  //     img: "/images/clay-banks-cReV-cbE2L4-unsplash.jpg",
  //     price: 85_000,
  //   },
  //   {
  //     id: 6,
  //     title: "پرسونال برندینگ برای برنامه نویسان",
  //     author: "سعیدی‌راد",
  //     img: "/images/snowy.jpg",
  //     price: 0,
  //   },
  //   {
  //     id: 7,
  //     title: "ساخت وبلاگ ساده با جاوا اسکریپت",
  //     author: "سعیدی‌راد",
  //     img: "/images/clay-banks-cReV-cbE2L4-unsplash.jpg",
  //     price: 36_000,
  //   },
  //   {
  //     id: 8,
  //     title: "شبکه سازی حرفه‌ای برای برنامه نویسان",
  //     author: "عبادی",
  //     img: "/images/snowy.jpg",
  //     price: 145_000,
  //   },
  // ];

  const [articles, setArticles] = useState([
    {
      id: 1,
      title: "ساخت اولین پروژه رزومه‌ای با پایتون: قدم‌به‌قدم تا موفقیت",
      author: "سعیدی‌راد",
      img: "/images/clay-banks-cReV-cbE2L4-unsplash.jpg",
      price: 0,
    },
    {
      id: 2,
      title: "ساخت اولین پروژه رزومه‌ای با React: قدم‌به‌قدم تا موفقیت",
      author: "قدیر یلمه",
      img: "/images/snowy.jpg",
      price: 0,
    },
    {
      id: 3,
      title: "توسعه کامپوننت های اصولی برای React",
      author: "سعیدی‌راد",
      img: "/images/clay-banks-cReV-cbE2L4-unsplash.jpg",
      price: 25_000,
    },
    {
      id: 4,
      title: "5 نکته مهم و تجربی برای React",
      author: "عبادی",
      img: "/images/snowy.jpg",
      price: 32_000,
    },
    {
      id: 5,
      title: "برنامه نویسی در عصر هوش مصنوعی",
      author: "خندقی",
      img: "/images/clay-banks-cReV-cbE2L4-unsplash.jpg",
      price: 85_000,
    },
    {
      id: 6,
      title: "پرسونال برندینگ برای برنامه نویسان",
      author: "سعیدی‌راد",
      img: "/images/snowy.jpg",
      price: 0,
    },
    {
      id: 7,
      title: "ساخت وبلاگ ساده با جاوا اسکریپت",
      author: "سعیدی‌راد",
      img: "/images/clay-banks-cReV-cbE2L4-unsplash.jpg",
      price: 36_000,
    },
    {
      id: 8,
      title: "شبکه سازی حرفه‌ای برای برنامه نویسان",
      author: "عبادی",
      img: "/images/snowy.jpg",
      price: 145_000,
    },
  ]);

  const removeArticle = (articleID) => {
    const newArticles = articles.filter((article) => article.id !== articleID);
    setArticles(newArticles);
  };

  let hasPlan = true;

  return (
    <div>
      <Header hasPlan={hasPlan} />

      {/* Main Content */}
      <main>
        <section
          id="hero-section"
          className="container flex items-center justify-between"
        >
          <div id="headline">
            <h1 id="title">سبزبلاگ؛ مرجع آموزش و پروژه‌های برنامه‌نویسی</h1>
            <p id="caption">
              سبزبلاگ فضایی برای یادگیری برنامه‌نویسی و به‌اشتراک‌گذاری دانش
              است. اینجا مقالات آموزشی، نکات کاربردی و پروژه‌های رزومه‌ای
              برنامه‌نویسی با زبانی ساده و حرفه‌ای ارائه می‌شه. هدف ما کمک به
              شماست تا مهارت‌هاتون رو تقویت کنید و رزومه‌ای قوی با پروژه‌های
              جذاب بسازید!
            </p>
            <div id="hero-btns" className="gap-2">
              <button className="btn primary-btn">خواندن مقالات</button>
              {hasPlan && (
                <button className="btn secondary-btn">تهیه اشتراک</button>
              )}
            </div>
          </div>
          <div id="image-container">
            <img src="./public/images/hero-illustrator.png" />
          </div>
        </section>
        <section id="articles-section">
          <div id="articles-header" className="container flex justify-between">
            <h2 id="section-title">مقالات اخیر</h2>
            <a href="#" className="read-more">
              {" "}
              بیشتر بخوانید{" "}
            </a>
          </div>

          <div id="items" className="container">
            {/* List Rendering */}
            {articles.map((article) => (
              <Article key={article.id} {...article} onRemove={removeArticle} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
