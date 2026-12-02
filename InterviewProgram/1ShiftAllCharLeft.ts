function shiftAllCharLeft(str: string): string {
  let normalChar: string = "";
  let specialChar: string = "";
  for (let i = 0; i < str.length; i++) {
    const ch: string = str.charAt(i);
    if ((ch >= "A" && ch <= "Z") || (ch >= "a" && ch <= "z") || (ch >= "0" && ch <= "9")) {
      normalChar += ch;
    } else {
      specialChar += ch;
    }
  }
  let newString = normalChar + specialChar;
  return newString;
}

let input = "Auto&%*^^i(o*^n$(($$mat";

input = shiftAllCharLeft(input);
console.log(input);
