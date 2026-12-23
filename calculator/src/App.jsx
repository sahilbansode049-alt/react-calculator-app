import styles from "./App.module.css";
import Display from "./component/Display";
import ButtonsContainer from "./component/ButtonContainer";
import { useState } from "react";

function App() {
  const [calVal, setCalVal] = useState("");

  const onButtonClick = (event, ButtonText) => {
    if (ButtonText === "C") {
      setCalVal("");
    } else if (ButtonText === "=") {
      const result = eval(calVal);
      setCalVal(result);
    } else {
      const newDisplayValue = calVal + ButtonText;
      setCalVal(newDisplayValue);
    }
  };

  return (
    <div className={styles.calculator}>
      <h4>Calculator</h4>
      <Display displayValue={calVal}></Display>
      <ButtonsContainer onButtonClick={onButtonClick}></ButtonsContainer>
    </div>
  );
}

export default App;
