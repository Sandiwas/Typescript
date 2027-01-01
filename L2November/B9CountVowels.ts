class CountVowels {
  public static main(): void {
    let str: string = "Sandip Gahudas Wasekar";
    str = this.removeSpaceMakeLowerCase(str);
    console.log(str);
    this.countVowels(str);
  }

  public static countVowels(str: string) {
    let vowelsCount: number = 0;
    let consonantCount: number = 0;
    let vowels: string = "";
    let consonats: string = "";

    for (let i = 0; i < str.length; i++) {
      let ch = str.charAt(i);
      if (ch === "a" || ch === "e" || ch === "i" || ch === "o" || ch === "u") {
        vowels += ch;
        vowelsCount++;
      } else {
        consonantCount++;
        consonats += ch;
      }
    }

    console.log("Count of vowels : ", vowelsCount);
    console.log("Count of consonant : ", consonantCount);
    console.log("vowels : ", vowels);
    console.log("consonant : ", consonats);
  }
  public static removeSpaceMakeLowerCase(str: string): string {
    let lowerCase = "";
    for (let i = 0; i < str.length; i++) {
      let ch = str.charAt(i);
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

CountVowels.main();
