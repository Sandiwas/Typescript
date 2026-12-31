class A3ReversEachStringinSentence {
  public static main() {
    let str: string = "Automation is Fun";
    str = this.removeSpaceMakeLowerCase(str);
    console.log(str);
    str = this.reverseStringInSentence(str);
    console.log(str);
  }

  public static reverseStringInSentence(str: string): string {
    let arr: string[] = str.split(" ");
    let result: string = "";
    for (let i = 0; i < arr.length; i++) {
      let word: string = arr[i];
      let reverseString: string = "";
      for (let i = word.length - 1; i >= 0; i--) {
        reverseString += word.charAt(i);
      }
      result += reverseString + " ";
    }
    return result;
  }

  public static removeSpaceMakeLowerCase(str: string): string {
    let lowerCase = "";
    for (let i = 0; i < str.length; i++) {
      let ch: string = str.charAt(i);
      if (ch >= "A" && ch <= "Z") {
        ch = String.fromCharCode(ch.charCodeAt(0) + 32);
      }
      lowerCase += ch;
    }
    return lowerCase;
  }
}

A3ReversEachStringinSentence.main();
