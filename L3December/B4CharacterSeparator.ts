class CharacterSeparator {
  public static main(): void {
    let str: string = "SDFA3jdjdn3765678#$%^#";
    this.characterSeprator(str);
  }

  public static characterSeprator(str: string) {
    let lowerCase = "";
    let upperCase = "";
    let numbers = "";
    let specialChar = "";
    for (let i = 0; i < str.length; i++) {
      let ch: string = str.charAt(i);
      if (ch >= "A" && ch <= "Z") {
        lowerCase += String.fromCharCode(ch.charCodeAt(0) + 32);
      } else if (ch >= "a" && ch <= "z") {
        upperCase += String.fromCharCode(ch.charCodeAt(0) - 32);
      } else if (ch >= "0" && ch <= "9") {
        numbers += ch;
      } else {
        specialChar += ch;
      }
    }
    console.log("lowerCase : ", lowerCase);
    console.log("upperCase : ", upperCase);
    console.log("numbers : ", numbers);
    console.log("specialChar : ", specialChar);
  }
}

CharacterSeparator.main();
