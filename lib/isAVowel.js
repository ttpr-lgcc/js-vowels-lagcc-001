'use strict';

const isAVowel = function(lttr) {
  let vowels = ["a", "e", "i", "o", "u"];
  return vowels.includes(lttr.toLowerCase());
};
console.log(isAVowel("A")) //true
console.log(isAVowel("a")) //true
console.log(isAVowel("y")) //false
console.log(isAVowel("r")) //false
console.log(isAVowel("i")) //true
console.log(isAVowel("e")) //true
module.exports = isAVowel;
