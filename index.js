// Task-1: Count how many times a string has the letter a

let str = "An apple a day keeps the doctor away";
let count = 0;
for (let char of str) {
  if (char === "a") {
    count++;
  }
}
console.log(`The letter 'a' appears ${count} times in the string.`);

// Task-2: Count how many times a string has the letter a or A

let str2 = "An apple a day keeps the doctor Away";
let count2 = 0;
for (let char of str2) {
  if (char === "a" || char === "A") {
    count2++;
  }
}
console.log(`The letter 'a' or 'A' appears ${count2} times in the string.`);

// Task-3: Check whether a string contains all the vowels a, e, i, o, u
let str3 = "The quick brown fox jumps over the lazy dog";
let vowels = "aeiou";
let hasAllVowels = true;
for (let vowel of vowels) {
  if (!str3.toLocaleLowerCase().includes(vowel)) {
    hasAllVowels = false;
  }
}
console.log(`The string contains all vowels: ${hasAllVowels}`);

// Task-4: If a given string has either x, replace x by y. if the given string has X, replace it by Y.

let str4 = "Xenon and xylophone are examples of words with x and Y.";
let modifiedStr4 = "";
for (let char of str4) {
  if (char === "X") {
    modifiedStr4 += "Y";
  } else if (char === "Y") {
    modifiedStr4 += "X";
  } else if (char === "x") {
    modifiedStr4 += "y";
  } else if (char === "y") {
    modifiedStr4 += "x";
  } else {
    modifiedStr4 += char;
  }
}
console.log(`Modified string : ${modifiedStr4}`);

// Task-5: Capitalize Every first Letter of each word in a String
let str5 = "the quick brown fox jumps over the lazy dog";
let words = str5.split(" ");
for (let i = 0; i < words.length; i++) {
  words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
}
console.log(`Capitalized string: ${words.join(" ")}`);
