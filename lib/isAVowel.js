'use strict';

let lttr = "e"

var isAVowel = function(lttr){
  // your code goes here
  if(lttr == "A" || lttr == "a"){
    return true;
  }
  else if(lttr == "E" || lttr == "e"){
    return true;
  }
  else if(lttr == "I" || lttr == "i"){
    return true;
  }
  else if(lttr == "O" || lttr == "o"){
    return true;
  }
  else if(lttr == "U" || lttr == "u"){
    return true;
  }
  else {
    return false;
  }
};

module.exports = isAVowel;
