function ArrowFunction() {
  // Arrow function with implicit return
  const hello = () => "Hello World!";

  return (
    <div>
      <h2>Arrow Function</h2>
      <h3>Implicit Return</h3>
      <p>
        The arrow function expects a return value, and returns the value by
        default, without the <strong>return</strong> keyword.
      </p>

      <p>{hello()}</p>
    </div>
  );
}

export default ArrowFunction;
