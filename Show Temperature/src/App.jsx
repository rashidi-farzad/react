import { useState } from "react";
import "./App.css";
function App() {
  const [count, setCount] = useState(34);
  return (
    <div>
      <section id="wrapper" className={count > 20 ? "too-warm" : "too-cold"}>
        <header></header>
        <main id="main" className="">
          <p id="temp">{count}C</p>
          <div id="buttons">
            <button id="decrease" onClick={() => setCount(count - 1)}>
              Decrease
            </button>
            <button id="increase" onClick={() => setCount(count + 1)}>
              Increase
            </button>
          </div>
        </main>
        <footer></footer>
        <div id="bg-blur"></div>
      </section>
    </div>
  );
}

export default App;
