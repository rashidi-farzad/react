import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import "./App.css";
import Article from "./components/Article/Article";

function App() {
  return (
    <div>
      <Header />

      {/* Main Content */}
      <main>
        <section
          id="hero-section"
          class="container flex items-center justify-between"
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
              <button class="btn primary-btn">خواندن مقالات</button>
              <button class="btn secondary-btn">تهیه اشتراک</button>
            </div>
          </div>
          <div id="image-container">
            <img src="./public/images/hero-illustrator.png" />
          </div>
        </section>
        <section id="articles-section">
          <div id="articles-header" class="container flex justify-between">
            <h2 id="section-title">مقالات اخیر</h2>
            <a href="#" class="read-more">
              {" "}
              بیشتر بخوانید{" "}
            </a>
          </div>

          <div id="items" className="container">
            <Article
              author="رشیدی"
              title="ساخت اولین پروژه رزومه‌ای با پایتون: قدم‌به‌قدم تا موفقیت"
            />
            <Article
              author="همتی"
              title="ساخت اولین پروژه رزومه‌ای با React: قدم‌به‌قدم تا موفقیت"
            />
            <Article
              author="باقالی"
              title="ساخت اولین پروژه رزومه‌ای با Python: قدم‌به‌قدم تا موفقیت"
            />
            <Article
              author="محمدی"
              title="ساخت اولین پروژه رزومه‌ای با C#: قدم‌به‌قدم تا موفقیت"
            />
            <Article
              author="پاشا"
              title="ساخت اولین پروژه رزومه‌ای با GoLang: قدم‌به‌قدم تا موفقیت"
            />
            <Article
              author="میرزایی"
              title="ساخت اولین پروژه رزومه‌ای با Swift: قدم‌به‌قدم تا موفقیت"
            />
            <Article
              author="همایون فر"
              title="ساخت اولین پروژه رزومه‌ای با Catelin: قدم‌به‌قدم تا موفقیت"
            />
            <Article
              author="گلی"
              title="ساخت اولین پروژه رزومه‌ای با AI: قدم‌به‌قدم تا موفقیت"
            />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
