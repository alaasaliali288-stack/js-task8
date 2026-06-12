// 1. Reverse a String
// Problem: Write a function that takes a string as an argument and returns the string reversed.
let str1 = "javascript"
function reverseString(str) {
    let reversedstr = str.split("").reverse().join("")
    return reversedstr
}
console.log(reverseString(str1))

// 2. Palindrome Check
// Problem: Write a function that checks if a given string is a palindrome (reads the same forwards and backward). It should return true if it is a palindrome and false if it is not.
let str2 = "madam"
let str3 = "hello"
function isPalindrome(str) {
    let cleanedstr = str.toLowerCase().trim()
    let reversedstr = cleanedstr.split("").reverse().join("")
    return cleanedstr === reversedstr
}
console.log(isPalindrome(str2))
console.log(isPalindrome(str3))

// 3. Find the Maximum Number in an Array
// Problem: Write a function that takes an array of numbers and returns the largest number in it.
let arr1 = [1, 5, 3, 9, 2]
function findMaxNumber(arr) {
    return Math.max(...arr)
}
console.log(findMaxNumber(arr1))

// 4. Factorial Calculation
// Problem: Write a function that calculates the factorial of a given number. (The factorial of 5 is 5 * 4 * 3 * 2 * 1).
let num1 = 5
function factorialRecursive(num) {
    if(num < 0) { return "لا يمكن"}
    if((num === 0) || (num === 1)) { return 1 }
    return num * factorialRecursive(num - 1)
}
console.log(factorialRecursive(num1))

// 5. Prime Number Check
// Problem: Write a function that takes an integer num and checks if it is a prime number. A prime number is a natural number greater than 1 that has no positive divisors other than 1 and itself. The function should return true if the number is prime and false otherwise.
let num2 = 7
let num3 = 10
function isPrim(num) {
    if(num <= 1)  return false
    if(num === 2)  return true
    if(num % 2 === 0) return false
    let boundary = Math.sqrt(num)
    for (let i = 3; i <= boundary; i += 2) {
        if(num % i === 0){
            return false
        }
    }
    return true
}
console.log(isPrim(num2))
console.log(isPrim(num3))

// 6. Remove Duplicates from an Array
// Problem: Write a function that takes an array and returns a new array containing only the unique elements (no duplicates).
let arr2 = [1, 2, 2, 3, 4, 4, 5]
function removeDuplicates(arr) {
    return arr.filter((item,index) => arr.indexOf(item)===index)
}

console.log(removeDuplicates(arr2))

// 7. Find the Missing Number in a Sequence
// Problem: You are given an array containing 99 unique numbers whose values range from 1 to 100. Write a function to find the missing number.
let arr3 = []
for (let i = 0; i < 54; i++) 
    arr3[i] = i+1
for (let i = 54; i< 99; i++) 
    arr3[i] = i+2

function findMissingNumber(arr) {
    let missigNum
    for(let i = 0 ; i< arr.length ; i++){
        if(arr[i+1] - arr[i] ==2){
            missigNum = arr[i] + 1
        }
    }
    return missigNum
}
console.log(findMissingNumber(arr3))

// 8. Capitalize the First Letter of Each Word
let str4 = "hello world from javascript"

function capitalizeWords(str) {
    return str.split(' ').map(word => word.charAt(0).toUpperCase()+word.slice(1)).join(' ')
}
console.log(capitalizeWords(str4))

// 9. Anagram Check
let str9a = "listen"
let str9b = "silent"
function isAnagram(s1, s2) {
    if(s1.length !== s2.length) return false
    let sorted1 = s1.split('').sort().join('')
    let sorted2 = s2.split('').sort().join('')
    return sorted1 === sorted2
}
console.log(isAnagram(str9a, str9b))
console.log(isAnagram("hello", "world"))

// 10. Chunk an Array
let arr9 = [1, 2, 3, 4, 5, 6, 7]
function chunkArray(arr, size) {
    let result = []
    for(let i = 0; i < arr.length; i += size) {
        result.push(arr.slice(i, i + size))
    }
    return result
}
console.log(chunkArray(arr9, 3)) 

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

// 12. Rotate an Array to the Left
let arr13 = [1, 2, 3, 4, 5]
function rotateLeft(arr, n) {
    n = n % arr.length
    return arr.slice(n).concat(arr.slice(0, n))
}
console.log(rotateLeft(arr13, 2))  // [3,4,5,1,2]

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
let arr14 = [1, 2, 3, 2, 2, 4, 5, 2]
function mostFrequent(arr) {
    let count = {}          
    let maxItem = arr[0]    
    let maxCount = 0        
    for(let item of arr) {
        count[item] = (count[item] || 0) + 1  
        if(count[item] > maxCount) {          
            maxCount = count[item]
            maxItem = item
        }
    }
    return maxItem
}
console.log(mostFrequent(arr14))                       // 2
console.log(mostFrequent(['a','b','c','a','b','a']))   // 'a'

// 18. Sort an Array of Objects by a Property
const people = [{ name: "Alice", age: 30 },
                { name: "Bob", age: 25 },
                { name: "Charlie", age: 35 }]

function sortByAge(people) {
    let arr = [...people] 
    for(let i = 0; i < arr.length - 1; i++) {
        for(let j = 0; j < arr.length - 1 - i; j++) { 
            if(arr[j].age > arr[j+1].age) {
                let temp = arr[j]
                arr[j] = arr[j+1]
                arr[j+1] = temp
            }
        }
    }
    return arr
}
const sortedPeople = sortByAge(people)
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