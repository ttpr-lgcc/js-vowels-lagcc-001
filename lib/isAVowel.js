'use strict';

var isAVowel = function (lttr) {
  let vowels = ['a', "e", 'i', 'o', 'u'];
  let vowels_size = vowels.length;

  for (let i = 0; i < vowels_size; i++) {
    if (lttr === vowels[i]) {
      return true;
    } else {
    }
  }
  return false;

};

module.exports = isAVowel;
