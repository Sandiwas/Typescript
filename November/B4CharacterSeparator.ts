class CharacterSeprator {
  public static main(): void {
    let str: string = "SDFA3jdjdn3765678#$%^#";
    this.charSeprator(str);
  }

  public static charSeprator(str: string) {
    let lowerCase: string = "";
    let upperCase: string = "";
    let specialChar: string = "";
    let numbers: string = "";

    for (let i = 0; i < str.length; i++) {
      let ch: string = str.charAt(i);
      if (ch >= "A" && ch <= "Z") {
        lowerCase += ch;
      } else if (ch >= "a" && ch <= "z") {
        upperCase += ch;
      } else if (ch >= "0" && ch <= "9") {
        numbers += ch;
      } else {
        specialChar += ch;
      }
    }
    console.log("LowerCase : ", lowerCase);
    console.log("UpperCase : ", upperCase);
    console.log("Numbers : ", numbers);
    console.log("SpecialChar: ", specialChar);
  }
}
CharacterSeprator.main();