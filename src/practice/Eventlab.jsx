function EventLab() {
  const names = ["Brownies", "Rolls", "Cookies"];

  function sayHello() {
    console.log("Hello!");
  }

  return (
    <div>
      <button onClick={sayHello}>Say hello</button>
      <button onClick={() => console.log("Added")}>Add</button>
      {names.map((n) => (
        <button key={n} onClick={() => console.log("Chosen: " + n)}>
          {n}
        </button>
      ))}
    </div>
  );
}

export default EventLab;