import { useState } from "react";
import "./App.css";
import Button from "./components/Button/Button";
function App() {
  const [count, setCount] = useState(34);

  const decreaseTemp = () => {
    setCount(count - 1);
  };

  const increaseTemp = () => {
    setCount(count + 1);
  };

  return (
    <div>
      <section id="wrapper" className={count > 20 ? "too-warm" : "too-cold"}>
        <header></header>
        <main id="main" className="">
          <p id="temp">{count}C</p>
          <div id="buttons">
            <Button id="decrease" clickHandler={decreaseTemp}>
              Decrease
            </Button>
            <Button id="increase" clickHandler={increaseTemp}>
              Increase
            </Button>
          </div>
        </main>
        <footer></footer>
        <div id="bg-blur"></div>
      </section>
    </div>
  );
}

export default App;
