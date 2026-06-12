// 1. Reverse a String
let str1 = "javascript"

function reverseString(str) {
    return str.split('').reverse().join('')
}

console.log(reverseString(str1))

// 2. Palindrome Check
let str2 = "madam"
let str3 = "hello"

function isPalindrom(str) {
    let cleanedStr = str.toLowerCase().replace(/[w_]/g,"")
    let reversedStr = str.split('').reverse().join('')
    return cleanedStr === reversedStr
}
console.log(isPalindrom(str2))
console.log(isPalindrom(str3))

// 3. Find the Maximum Number in an Array
let arr1 = [1,5,3,9,2]

const findMaxSmart = arr => (arr& arr.length>0 ?
    Math.max(...arr) : "X")

console.log(findMaxSmart(arr1))

// 4. Factorial Calculation
let num1 = 5

function factorialRecursive(num) {
    if(num<0) return "لا يمكن"
    if(num===0 || num===1) return 1 
    return num * factorialRecursive(num - 1)
}
console.log(factorialRecursive(num1))

// 5. Prime Number Check
let num2 = 7
let num3 = 10

function isPrime(num) {
    if (num<=1) return false
    if (num===2) return true
    if(num%2===0) return false
    let boundary = Math.sqrt(num)
    for (let i=3 ; i<=boundary ;i+=2){
        if(num%i===0){
            return false
        }
    }
    return true
}
console.log(isPrime(num2))
console.log(isPrime(num3))

// 6. Remove Duplicates from an Array
let arr2 = [1,2,2,3,4,4,5]

function removeDuplicatesWithFilter(arr) {
    return arr.filter((item,index) => arr.indexOf(item)===index)
}
console.log(removeDuplicatesWithFilter(arr2))

// 7. Find the Missing Number in a Sequence
// let arr = []
// for(let i=0 ; i<100 ; i++){
//     arr[i]=i+1
// }
let arr =[0,1,2,3,4,6,7,8,9]

function findMissingNumber(arr) {
    for(let i of arr){
    if(arr[i+1] - arr[i]===2){
        let x = arr[i] +1
        console.log(x)
    }
}
}



// 8. Capitalize the First Letter of Each Word
let str4 = "hello world from javascript"

function capitalizeWords(str) {
    return str.split('').map(word => word.charAt(0).toUpperCase()+word.slice(1)).join('')
} 
console.log(capitalizeWords(str4))

// 9. Anagram Check
// let str11 = "listen"
// let str12 = "silent"

// let string3 = "hello"
// let string4 = "world"

function isAnagram(str1,str2) {
    
    for(let char of str1){
        if(str2.includes(char) && (str1.length===str2.length)){
            return true
        }
        else{
            return false
        }
    }
}
console.log(isAnagram("listen","silent"))
console.log(isAnagram("hello","world"))
console.log(isAnagram("hello","heloo"))
//     const cleanedStr1 = str1.toLowerCase().replace(/[^a-z0-9]/g,"").split('').sort().join('')
//     const cleanedStr2 = str2.toLowerCase().replace(/[^a-z0-9]/g,"").split('').sort().join('')
//     return cleanedStr(str1)===cleanedStr(str2)
// }
// console.log(isAnagram(str11,str12))
// console.log(isAnagram(string3,string4))

// 10. Chunk an Array
// let arr4 = [1,2,3,4,5,6,7]
// let s = 3

// function chunkArray(arr,size) {
//     let chunked =[]
//     for(let element of arr){
//         let lastChunk = chunked[chunked.length -1]
//         if(!lastChunk || lastChunk([element])){
//     }else{
//     lastChunk.push(element)
//     }
//     }
//     return chunked
// }
// console.log(chunkArray(arr4,s))

// 11. Find a Pair of Numbers that Sum to a Target Value
let arr5 = [10,5,2,7,8,3]
let target = 10

function findPairWithSum(arr,target) {
    let visited = new Set()
    for(let number of arr){
        let needed = target - number
        if(visited.has(needed)){
            return [needed,number]
        }
        visited.add(number)
    }
    return null
}
console.log(findPairWithSum(arr5,target))

// 12. Rotate an Array to the Left
let arr9 = [1,2,3,4,5]
let k = 2
function rotateLeft(arr,k) {
    const n = arr.length
    let kk = k % n
    return arr.slice(kk).concat(arr.slice(0,kk))
}
console.log(rotateLeft(arr9,k))

// 13. Find the Intersection of Two Arrays
let arr10 = [1,2,3,4]
let arr11 = [3,4,5,6]

function getUniqueIntersection(arr1,arr2) {
    let result = []
    for(let item of arr1){
        if(arr2.includes(item) && !result.includes(item)){
            result.push(item)
        }
    }
    return result
}
console.log(getUniqueIntersection(arr10,arr11))

// 14. Count Character Frequency in a String
let str5 = "hello"
function countCharFrequency(str) {
    let frequency = {}
    for(let char of str){
        if(frequency[char]){
            frequency[char]++
        }
        else{
            frequency[char] = 1
        }
    }
    return frequency
}
console.log(countCharFrequency(str5))

// 15. Flatten a Nested Array
let arr12 = [1,[2,3],[4,[5,6]]]

function flattenArray(arr) {
    let result = []

    for(let item of arr) {
        if(Array.isArray(item)){
            result = result.concat(flattenArray(item))
        }
        else{
            result.push(item)
        }
    }
    return result
}
console.log(flattenArray(arr12))

// 16. Find the Longest Word in a Sentence
let str6 = "The quick brown fox jumped over the lazy dog"

function findLongestWord(sentence) {
    let words = sentence.split(" ")
    let longestWord = ""
    for(let word of words) {
        if(word.length > longestWord.length) {
            longestWord = word
        }
    }
    return longestWord
}
console.log(findLongestWord(str6))

// 17. Find the Most Frequent Element in an Array
let arr13 = [1, 2, 3, 2, 2, 4, 5, 2]
let arr14 = ['a', 'b', 'c', 'a', 'b', 'a']

function findMostFrequent(arr) {
    let counts = {}
    let maxCount = 0
    let mostFrequentElement = null
    for(let element of arr){
        counts[element] = (counts[element] || 0) +1
    if(counts[element] > maxCount) {
        maxCount = counts[element]
        mostFrequentElement = element
    }
}
console.log(findMostFrequent(arr13))
console.log(findMostFrequent(arr14))
// for number not string
return typeof arr[0] === 'number'? Number(mostFrequentElement) : mostFrequentElement 
}
console.log(findMostFrequent(arr13))
console.log(findMostFrequent(arr14))

// 18. Sort an Array of Objects by a Property
const people = [{ name: "Alice", age: 30 },
                { name: "Bob", age: 25 },
                { name: "Charlie", age: 35 }]

const sortedPeople = [...people].sort((a,b) => a.age - b.age)
    // people.sort((a,b) => a.age - b.age)
console.log(sortedPeople)

// 19. Find the First Non-Repeating Character
let str7 = "swiss"
let str8 = "aabbcc"

function firstNonRepeatingChar(str) {
    let charCount = {}
    for(let char of str){
        charCount[char]=(charCount[char] || 0) +1
    }
    for(let char of str){
        if(charCount[char]===1){
            return char
        }
    }
    return null
}
console.log(firstNonRepeatingChar(str7))
console.log(firstNonRepeatingChar(str8))

// 20. Symmetric Difference of Two Arrays
let arr15 = [1,2,3]
let arr16 = [3,4,5]

function symmetricDifference(arr1,arr2) {

    let result = []

    for(let item of arr1) {
        if(!arr2.includes(item)){
            result.push(item)
        }
    }
    for(let item of arr2) {
        if(!arr1.includes(item)){
            result.push(item)
        }
    }
    return result
}

console.log(symmetricDifference(arr15,arr16))


