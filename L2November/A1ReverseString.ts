class A1ReverseString {
  public static main(): void {
    let str = "Auto mation";
    str = this.removeSpaceMakeLowerCase(str);
    console.log(str);
    str = this.reverseString(str);
    console.log(str);
  }

  public static reverseString(str: string): string {
    let result = "";
    for (let i = str.length - 1; i >= 0; i--) {
      result += str.charAt(i);
    }
    return result;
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

A1ReverseString.main();
