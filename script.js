let expression = "";
let operator = "";

function press(value) {
  expression += value;
  document.getElementById("display").value = expression;
}

function setOperator(op) {
  operator = op;
  expression += op;
  document.getElementById("display").value = expression;
}

function calculate() {
  try {
    let result;
    const xInput = document.getElementById("xValue").value;
    const yInput = document.getElementById("yValue").value;

    const x = xInput ? parseFloat(xInput) : 0;
    const y = yInput ? parseFloat(yInput) : 0;

    let replacedExpr = expression;

    replacedExpr = replacedExpr.replace(/x/g, x).replace(/y/g, y);

    replacedExpr = replacedExpr.replace(/√(\d+(\.\d+)?|x|y|\([^)]+\))/g, match => {
    const inner = match.slice(1); 
    return `Math.sqrt(${inner})`;

    });
    
    result = eval(replacedExpr);

    document.getElementById("display").value = `${expression} = ${result}`;
    document.getElementById("result").textContent = result;

    expression = "";
    operator = "";
  } catch (err) {
    document.getElementById("display").value = "Error";
    expression = "";
  }
}

function clearField() {
  expression = "";
  operator = "";
  document.getElementById("display").value = "";
  document.getElementById("result").textContent = "0";
  document.getElementById("xValue").value = "";
  document.getElementById("yValue").value = "";
}
