async function fetchInput() {
  try {
    const response = await fetch("https://adventofcode.com/2026/day/1/input", {
        headers: {
            Cookie: `session=${process.env.AOC_SESSION}`
        }
    });
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Response status: ${response.status}, ${errorText}`);
    }

    let text = await response.text();
    const DATA = text.trim().split("\n");

    proccessData(DATA);
  } catch (e) {
    console.error(e);
  }
}

function proccessData (DATA) {
    const MAP_EL_COUNT = new Map()

    // el:ocorrencias
    DATA.forEach(el => {
        // pega o valor atual do contador para o elemento, se n estiver no map ainda, cria iniciando em zero
        const currentCount = MAP_EL_COUNT.getOrInsert(el, 0);
        MAP_EL_COUNT.set(el, currentCount + 1);
    })
    
    
    /* ----- estrategia ------
    // agr que temos os contadores, reinserir ordenando
    // pra cada valor no map (id => qtde)
    -> inserir o primeiro
    -> ir inserindo os proximos comparando com o ultimo maior
    -> se o valor atual é maior que o ultimo maior, insere dps
    -> se o valor atual é menor que o ultimo maior, compara com o anterior ao ultimo maior
    -> se estiver comparando com o ultimo elemento, insere no inicio*/
    
    let elCountSorted = []
    for(let el of MAP_EL_COUNT) {
        const EL_COUNT_SORTED_LENGTH = elCountSorted.length;
        if(EL_COUNT_SORTED_LENGTH === 0) {
            elCountSorted.push(el)
        } else {
            for(let i = EL_COUNT_SORTED_LENGTH - 1; i >= 0; i--) { 
                let lastElement = elCountSorted[i]
                if(el[1] >= lastElement[1]) {
                    if(EL_COUNT_SORTED_LENGTH === 1) {
                        elCountSorted.push(el)
                    } else {
                        elCountSorted = [...(elCountSorted.slice(0, i+1)), el, ...(elCountSorted.slice(i+1, EL_COUNT_SORTED_LENGTH))]
                    }
                    break;
                } else {
                    if (i == 0) {
                        elCountSorted.unshift(el)
                        break;
                    }
                }
            }
        }
    }

    let getAnswer = input => input.reduce((acc, el) => acc * Number(el[0]), 1)
    
    const ANSWER_PT1 = getAnswer(elCountSorted.slice(-3, elCountSorted.length))
    const ANSWER_PT2 = getAnswer(elCountSorted.slice(0, 3));

    console.log(`ANSWER_PT1 = ${ANSWER_PT1}, ANSWER_PT2 = ${ANSWER_PT2}`);
}

await fetchInput();