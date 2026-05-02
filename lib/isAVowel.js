'use strict';

var isAVowel = function(lttr){
  const vowels = ['a', 'e', 'i', 'o', 'u']

  return vowels.includes(lttr, 0)

};

module.exports = isAVowel;
