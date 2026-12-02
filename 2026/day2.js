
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

    getDistance(DATA);
  } catch (e) {
    console.error(e);
  }
}

function getDistance(input) {
    let pattern = "roygbv";
    let waypoints = pattern;
    
    let currentStep = 0;
    for(let i = 0; i < input.length; i++) {
        let current = input[i];

        let lastIndexOfCurrentEl = waypoints.lastIndexOf(current);
    
        if(lastIndexOfCurrentEl > -1 && lastIndexOfCurrentEl > currentStep && lastIndexOfCurrentEl != currentStep){
            currentStep = lastIndexOfCurrentEl;
        } else {
            waypoints += pattern;
            currentStep = waypoints.lastIndexOf(current);
        }
    }

    console.log(currentStep);
}

await fetchInput();