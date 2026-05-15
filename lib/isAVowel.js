'use strict';

var isAVowel = function(lttr){
 return (
    lttr === 'a' ||
    lttr === 'e' ||
    lttr === 'i' ||
    lttr === 'o' ||
    lttr === 'u'
  );
};

module.exports = isAVowel;