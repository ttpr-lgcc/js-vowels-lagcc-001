'use strict';


var isAVowel = function(lttr){
  if(lttr == "a"||lttr == "e" || lttr == "i"|| lttr == "o"|| lttr == "u" || lttr == "A" || lttr == "E"|| lttr == "I"|| lttr == "O"|| lttr == "U"){
    console.log(lttr + " is a vowel");
    return true;
  }
  else return false;

};



module.exports = isAVowel;

