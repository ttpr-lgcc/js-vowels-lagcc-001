"use strict";

var isAVowel = function (lttr) {
  var lowerLttr = lttr.toLowerCase();

  if (
    lowerLttr === "a" ||
    lowerLttr === "e" ||
    lowerLttr === "i" ||
    lowerLttr === "o" ||
    lowerLttr === "u"
  ) {
    return true;
  } else {
    return false;
  }
};

module.exports = isAVowel;
