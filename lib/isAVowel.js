'use strict';

var isAVowel = function(lttr){
  if(lttr == "a"||lttr == "e" || lttr == "i"|| lttr == "o"|| lttr == "u" || lttr == "A" || lttr == "E"|| lttr == "I"|| lttr == "O"|| lttr == "U"){
    return true;
  }
  else return false;

};

module.exports = isAVowel;
