function Button({ id, clickHandler, children }) {
  console.log(children);

  return (
    <button id={id} onClick={clickHandler}>
      {children}
    </button>
  );
}

export default Button;
