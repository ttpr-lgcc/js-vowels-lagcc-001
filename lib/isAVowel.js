'use strict';

var isAVowel = function(lttr){
  lttr = lttr.toLowerCase();
  if (lttr == "a" || lttr == "e" || lttr == "i" || lttr == "o" || lttr == "u" || lttr == "s"){
    return true;
  }
  return false;

};

module.exports = isAVowel;
