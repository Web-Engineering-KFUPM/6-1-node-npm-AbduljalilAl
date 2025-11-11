import _ from "lodash";

export function parseNumbers(input) {
  const wrappedNumbers = _.map(input, (value) => {
    const num = Number(value);
    return Number.isNaN(num) ? null : { value: num };
  });

  const validEntries = _.compact(wrappedNumbers);
  return _.map(validEntries, "value");
}

export function isValidOperation(operation) {
  const validOps = ["add", "subtract", "multiply", "divide"];
  return _.includes(validOps, _.toLower(operation));
}

