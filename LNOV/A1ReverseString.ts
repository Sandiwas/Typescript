class ReverseString {
  public static main(): void {
    let str: string = "Automat ion";

    str = this.removeSpaceMakeLowerCase(str);
    console.log("String without space and lowerCase : ", str);
    str = this.reverseString(str);
    console.log(str);
  }

  public static reverseString(str: string): string {
    let result: string = "";
    for (let i = str.length - 1; i >= 0; i--) {
      result += str.charAt(i);
    }
    return result;
  }

  public static removeSpaceMakeLowerCase(str: string): string {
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

ReverseString.main();
