import { input } from "./input.js";
const actions = input.split("\n");

let zeroPointerCounter = 0;
let pointer = 50;

const extractAction = (action) => {
  const direction = action.charAt(0);
  const steps = +action.slice(1);
  return [direction, steps];
};

const normalizePointerAndCountZero = () => {
  if (pointer > 99) {
    pointer -= 100;
    zeroPointerCounter++;
    return;
  }
  if (pointer < 0) {
    pointer += 100;
    zeroPointerCounter++;
    return;
  }
  if (pointer === 0) {
    zeroPointerCounter++;
  }
};

const normalizePointer = () => {
  if (pointer > 99) {
    pointer -= 100;
    return;
  }
  if (pointer < 0) {
    pointer += 100;
    return;
  }
};

const extractHundreds = (num) => {
  return Math.floor(num / 100);
};

const prepareStepsForMoving = (steps) => {
  if (steps > 99) {
    const fullCircles = extractHundreds(steps);
    zeroPointerCounter += fullCircles;
    return steps % 100;
  }
  return steps;
};

const main = () => {
  actions.forEach((action) => {
    const [direction, steps] = extractAction(action);
    if (direction === "R") {
      const movingSteps = prepareStepsForMoving(steps);
      if (movingSteps > 0) {
        pointer += movingSteps;
        normalizePointerAndCountZero();
      }
    } else if (direction === "L") {
      const movingSteps = prepareStepsForMoving(steps);
      if (movingSteps > 0) {
        if (pointer !== 0) {
          pointer -= movingSteps;
          normalizePointerAndCountZero();
        } else {
          pointer -= movingSteps;
          normalizePointer();
        }
      }
    }
  });
  // 5489 too low
  // 6513 too high
  console.log(zeroPointerCounter);
};

main();
