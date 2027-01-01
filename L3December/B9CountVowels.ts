class CountVowel {
  public static main(): void {
    let str: string = "Sandip Gahudas Wasekar";
    str = this.removeSpaceMakeLowerCase(str);
    console.log(str);
    this.countVowelsAndConsonants(str);
  }
  public static countVowelsAndConsonants(str: string) {
    let countVowels: number = 0;
    let conuntConsonants: number = 0;
    for (let i = 0; i < str.length; i++) {
      let ch: string = str.charAt(i);
      if (ch === "a" || ch === "e" || ch === "i" || ch === "o" || ch === "u") {
        countVowels++;
      } else {
        conuntConsonants++;
      }
    }
    console.log("count of vowels : ", countVowels);
    console.log("count of consonants : ", conuntConsonants);
  }

  public static removeSpaceMakeLowerCase(str: string) {
    let lowerCase: string = "";
    for (let i = 0; i < str.length; i++) {
      let ch: string = str.charAt(i);
      if (ch !== " ") {
        if (ch >= "A" && ch <= "Z") {
          ch = String.fromCharCode(ch.charCodeAt(0) + 32);
        }
        lowerCase += ch;
      }
    }
    return lowerCase;
  }
}


CountVowel.main();