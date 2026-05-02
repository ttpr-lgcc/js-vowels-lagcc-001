'use strict';

var isAVowel = function(lttr){
  // your code goes here
  var lowerLtr = lttr.toLowerCase();
  if (lowerLtr == "a" || lowerLtr == "e" || lowerLtr == "i" || lowerLtr == "o" || lowerLtr == "u") {
    return true;
  } else {
    return false;
  }
};

console.log(isAVowel("h"));
