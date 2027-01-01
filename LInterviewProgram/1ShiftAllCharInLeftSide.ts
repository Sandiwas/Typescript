class ShiftAllCharInLeftSide {
  public static main() {
    let str = "Auto&%*^^i(o*^n$(($$mat";
    this.shiftAllCharLeftSide(str);
  }

  public static shiftAllCharLeftSide(str: string) {
    let noramlaChar = "";
    let specialChar = "";
    for (let i = 0; i < str.length; i++) {
      let ch: string = str.charAt(i);
      if ((ch >= "A" && ch <= "Z") || (ch >= "a" && ch <= "a") || (ch >= "0" && ch <= "9")) {
        noramlaChar += ch;
      } else {
        specialChar += ch;
      }
    }

    let newString = noramlaChar + specialChar;
    console.log(newString);
  }
}

ShiftAllCharInLeftSide.main();
