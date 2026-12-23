import styles from "./ButtonContainer.module.css";

const ButtonsContainer = ({ onButtonClick }) => {
  const buttonNames = [
    "C",
    "1",
    "2",
    "+",
    "3",
    "4",
    "-",
    "5",
    "6",
    "*",
    "7",
    "8",
    "/",
    "=",
    "9",
    "0",
    ".",
  ];

  return (
    <div className={styles.buttonsContainer}>
      {buttonNames.map((buttons, index) => (
        <button
          key={index}
          className={styles.button}
          onClick={(event) => onButtonClick(event, buttons)}
        >
          {buttons}
        </button>
      ))}
    </div>
  );
};
export default ButtonsContainer;
