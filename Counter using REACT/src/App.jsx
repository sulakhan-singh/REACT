import { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import'./App.css';
function App() {



  let [counter,setCounter]=useState(15)
  const addValue = () => {
    setCounter(counter+1);
  };

  const decreaseValue = () => {
  setCounter(counter-1);
  };
  return (
    <>
      <h1 className="heading">  This is a Counter</h1>;<h2 className="counter">Counter value:{counter}</h2>
      <button type="button" class="btn btn-success  button" id="button1"

      onClick={addValue}
      > add value{counter}</button>
      <br></br>
      <button type="button" class="btn btn-danger button "id="button2"
       onClick={decreaseValue}
       >decrease value{counter}</button>
    </>
  );
}

export default App;
