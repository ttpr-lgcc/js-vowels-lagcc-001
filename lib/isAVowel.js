'use strict';

var isAVowel = function(lttr){
  // your code goes here
  const myVowels = ["a", "e", "i", "o", "u"]
  return myVowels.includes(lttr);
};

module.exports = isAVowel;
