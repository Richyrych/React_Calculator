export function calculateResult(expression) {

    //iterate through string
    //separate string into sections by operators
    //perform logic in PEMDAS order using indexOf to identify priority
    //store parts oif calculated expression into a variable
    //rewrite variable with each pass of calculation
    let updatedExp = expression.split(/([+*\/-])/);
    
    

    let indexOfMult = updatedExp.indexOf("*")
    let indexOfDiv = updatedExp.indexOf("/")
    let indexOfAdd = updatedExp.indexOf("+")
    let indexOfSub = updatedExp.indexOf("-")
    let working = 0

    

    for (let i = 0; i < updatedExp.length; i++) {
        
        if (indexOfMult > 0) {
            working = Number(updatedExp[indexOfMult - 1]) * Number(updatedExp[indexOfMult + 1]);
            updatedExp[indexOfMult - 1] = working;
            updatedExp = updatedExp.slice(indexOfMult - 1, indexOfMult)
            indexOfMult = 0
        }
        

        if (indexOfDiv > 0) {
            working = Number(updatedExp[indexOfDiv - 1]) / Number(updatedExp[indexOfDiv + 1]);
            updatedExp[indexOfDiv - 1] = working;
            updatedExp = updatedExp.slice(indexOfDiv - 1, indexOfDiv);
            indexOfDiv = 0;
        }
        
        if (indexOfAdd > 0) {
            working = Number(updatedExp[indexOfAdd - 1]) + Number(updatedExp[indexOfAdd + 1]);
            updatedExp[indexOfAdd - 1] = working
            updatedExp = updatedExp.slice(indexOfAdd - 1, indexOfAdd)
            indexOfAdd = 0;
        }

        if (indexOfSub > 0) {
            working = Number(updatedExp[indexOfSub - 1]) - Number(updatedExp[indexOfSub + 1]);
            updatedExp[indexOfSub - 1] = working;
            updatedExp = updatedExp.slice(indexOfSub - 1, indexOfSub);
            indexOfSub = 0;
        }    
        

    }
    
    return updatedExp

}

export function clearCache(expression) {
    let newExpression = ''

    return newExpression
}