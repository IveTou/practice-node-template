'use strict';

function checkMatch(input, pair) {
    if(input === "]" && pair === "[") return true
    if(input === "}" && pair === "{") return true
    if(input === ")" && pair === "(") return true
    return false
}

export function isBalanced(s) {
    const stack = []
    
    if(s.length) {
        stack.push(s[0])
    } else {
        return true
    }

    for (let index = 1; index < s.length; index++) {
        if(checkMatch(s[index], stack.at(-1))) {
            stack.pop()
        } else {
            stack.push(s[index])
        }
    }

    return !stack.length

}

export function solution() {
    const testCase ="[()]{}{[()()]()}"
    const result = isBalanced(testCase);
    console.log(result)
    return result
}
