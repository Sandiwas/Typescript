class ReverseStringUsingPreDefinfMethos {
  public static main(): void {
    let str = "Aut omation";
    str = this.removeSpaceMakeLowerCase(str);
    console.log(str);
    str = this.reverseString(str);
    console.log(str);
  }
  public static reverseString(str: string): string {
    let result = str.split("").reverse().join("");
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
    return lowerCase.trim();
  }
}

ReverseStringUsingPreDefinfMethos.main();
