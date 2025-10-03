// Closure: outer function defines "square", inner function keeps access to it
function createSquareFunction() {
  function square(n) {
    return n * n;
  }
  return function (num) {
    return square(num);
  };
}

// Create closure instance
let squareIt = createSquareFunction();

function showSquare() {
  let input = document.getElementById("numberInput").value;

  if (input === "") {
    document.getElementById("output").innerHTML =
      "<h4>Please enter a number!</h4>";
  } else {
    let squared = squareIt(input); // closure is used here
    document.getElementById("output").innerHTML =
      "<h3>Square of " + input + " is " + squared + "</h3>";
  }
}
