import _ from "lodash";
import { add, subtract, multiply, divide } from "./utils/operations.js";
import { parseNumbers, isValidOperation } from "./utils/parser.js";

const [, , rawOperation, ...numberArgs] = process.argv;

if (!rawOperation) {
  console.log("Please provide an operation (add, subtract, multiply, divide).");
  process.exit(1);
}

if (_.isEmpty(numberArgs)) {
  console.log("Please provide at least one number to calculate.");
  process.exit(1);
}

const operation = _.toLower(rawOperation);

if (!isValidOperation(operation)) {
  console.log("Invalid operation. Use: add, subtract, multiply, or divide");
  process.exit(1);
}

const numbers = parseNumbers(numberArgs);

if (_.isEmpty(numbers)) {
  console.log("Please provide valid numeric values.");
  process.exit(1);
}

let result;

switch (operation) {
  case "add":
    result = add(numbers);
    break;
  case "subtract":
    result = subtract(numbers);
    break;
  case "multiply":
    result = multiply(numbers);
    break;
  case "divide":
    result = divide(numbers);
    break;
  default:
    console.log("Unsupported operation.");
    process.exit(1);
}

if (Number.isNaN(result)) {
  console.log("Error: division by zero is not allowed.");
  process.exit(1);
}

console.log(`Result: ${result}`);
