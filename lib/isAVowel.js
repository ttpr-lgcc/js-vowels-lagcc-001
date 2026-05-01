"use strict";

var isAVowel = function (lttr) {
  return (
    lttr == "a" ||
    lttr == "e" ||
    lttr == "i" ||
    lttr == "o" ||
    lttr == "u" ||
    lttr == "A" ||
    lttr == "E" ||
    lttr == "I" ||
    lttr == "O" ||
    lttr == "U"
  );
};

module.exports = isAVowel;
