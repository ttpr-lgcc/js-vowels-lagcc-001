'use strict';


var isAVowel = function(letter){
  letter = letter.toLowerCase();

  if (
    letter === 'a' ||
    letter === 'e' ||
    letter === 'i' ||
    letter === 'o' ||
    letter === 'u'
  ) {
    return true;
  } else {
    return false;
  }
}



module.exports = isAVowel;

console.log(isAVowel('A'));
console.log(isAVowel('e'));
console.log(isAVowel('x'));
