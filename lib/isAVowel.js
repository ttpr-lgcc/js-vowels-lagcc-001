'use strict';

var isAVowel = function(lttr){
  // your code goes here
var vowels = 'aeiou';
   return vowels.includes(lttr.toLowerCase());
};

module.exports = isAVowel;
