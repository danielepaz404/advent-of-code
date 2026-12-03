const PATTERN = "roygbv";

async function fetchInput() {
  try {
    const response = await fetch("https://adventofcode.com/2026/day/2/input", {
        headers: {
            Cookie: `session=${process.env.AOC_SESSION}`
        }
    });
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Response status: ${response.status}, ${errorText}`);
    }

    let text = await response.text();
    const DATA = text.trim();

    getAnswers(DATA);
  } catch (e) {
    console.error(e);
  }
}

function getAnswers(input){
    let ANSWER_PT1 = getDistance(input);
    let ANSWER_PT2 = getDistance(getRearrangedInput(input))

    console.log(`ANSWER_PT1 = ${ANSWER_PT1}, ANSWER_PT2 = ${ANSWER_PT2}`);
}

function getDistance(input) {
    let waypoints = PATTERN;
    
    let currentStep = 0;
    for(let i = 0; i < input.length; i++) {
        let current = input[i];

        let lastIndexOfCurrentEl = waypoints.lastIndexOf(current);
    
        if(lastIndexOfCurrentEl > -1 && lastIndexOfCurrentEl > currentStep && lastIndexOfCurrentEl != currentStep){
            currentStep = lastIndexOfCurrentEl;
        } else {
            waypoints += PATTERN;
            currentStep = waypoints.lastIndexOf(current);
        }
    }

    return currentStep;
}

function getCountMap(input){
    let charCountMap = new Map()
    for (let char of PATTERN) {
        if(input.indexOf(char) > -1){
            charCountMap.set(char, input.split(char).length - 1)
        } else {
            charCountMap.set(char, 0)
        }
    }

    return charCountMap;
}

function getRearrangedInput(input) {
    const CHAR_COUNT_MAP = getCountMap(input);
    
    // TODO: refatorar
    return "r".repeat(CHAR_COUNT_MAP.get("r")) 
        + "v".repeat(CHAR_COUNT_MAP.get("v")) // maior distancia entre r
        + "b".repeat(CHAR_COUNT_MAP.get("b")) // maior distancia entre v ... a partir daq eh o array pattern invertido
        + "g".repeat(CHAR_COUNT_MAP.get("g"))
        + "y".repeat(CHAR_COUNT_MAP.get("y"))
        + "o".repeat(CHAR_COUNT_MAP.get("o"));
        
}

await fetchInput();