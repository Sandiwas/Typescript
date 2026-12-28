class PlaindromeString {
  public static main(): void {
    let str: string = "re Fer";
    str = this.removeSpaceMakeLowerCase(str);
    this.isPlaindromeString(str);
  }

  public static isPlaindromeString(str: string) {
    if (str === this.reverseString(str)) {
      console.log(`${str} is plaindrome string`);
    } else {
      console.log(`${str} is not plaindrome string`);
    }
  }

  public static reverseString(str: string): string {
    let result: string = "";
    for (let i = str.length - 1; i >= 0; i--) {
      result += str.charAt(i);
    }
    return result;
  }

  public static removeSpaceMakeLowerCase(str: string): string {
    let lowerCase = "";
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

PlaindromeString.main();
