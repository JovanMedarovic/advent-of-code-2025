import { input } from "./input.js";
const actions = input.split("\n");
let zeroCounter = 0;

let pointer = 50;

const extractActions = (action) => {
  const direction = action.charAt(0);
  const steps = +action.slice(1);
  return [direction, steps];
};

const normalizePointerAndCountZeros = (pointerCalculatedValue) => {
  if (pointerCalculatedValue > 99) {
    pointer = pointerCalculatedValue - 100;
  } else if (pointerCalculatedValue < 0) {
    pointer = pointerCalculatedValue + 100;
  }
  pointer === 0 && zeroCounter++;
};

/**
 *
 * @param {steps} Number
 * @returns Number
 * This method should concat hundreds from the number since full circle doesn't affect counting
 */
const prepareStepsForMoving = (steps) => {
  if (steps > 99) {
    return steps % 100;
  }
  return steps;
};

const main = () => {
  actions.forEach((action) => {
    const [direction, steps] = extractActions(action);
    if (direction === "R") {
      const movingSteps = prepareStepsForMoving(steps);
      pointer = pointer + movingSteps;
      normalizePointerAndCountZeros(pointer);
    } else if (direction === "L") {
      const movingSteps = prepareStepsForMoving(steps);
      pointer = pointer - movingSteps;
      normalizePointerAndCountZeros(pointer);
    }
  });
  console.log(zeroCounter);
};

main();
