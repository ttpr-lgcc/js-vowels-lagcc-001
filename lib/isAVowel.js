 'use strict';

var isAVowel = function(lttr){
  return ['a','e','i','o','u'].includes(lttr.toLowerCase());
};

module.exports = isAVowel;
   