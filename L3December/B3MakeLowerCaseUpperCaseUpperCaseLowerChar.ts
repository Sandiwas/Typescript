class MakeLowerCaseUpperCaseUpperCaseLowerChar {
  public static main() {
    let str: string = "PrOgRaM2mIn3G";
    str = this.toggleCase(str);
    console.log(str);
  }

  public static toggleCase(str: string): string {
    let result: string = "";
    for (let i = 0; i < str.length; i++) {
      let ch: string = str.charAt(i);
      if (ch >= "A" && ch <= "Z") {
        result += String.fromCharCode(ch.charCodeAt(0) + 32);
      } else if (ch >= "a" && ch <= "z") {
        result += String.fromCharCode(ch.charCodeAt(0) - 32);
      } else {
        result += ch;
      }
    }
    return result;
  }
}

MakeLowerCaseUpperCaseUpperCaseLowerChar.main();
