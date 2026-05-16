'use strict';

var isAVowel = function(lttr){
   if (lttr === "a" || lttr === "e" || lttr === "i" || lttr === "o" || lttr === "u") {
    return true;
  } else {
    return false;
  }

};

module.exports = isAVowel;
