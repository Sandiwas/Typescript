class ReversEachStringinSentence {
  public static main(): void {
    let str: string = "Automation is Fun";
    str = this.makeLowerCase(str);
    console.log(str);
    str = this.reverseString(str);
    console.log(str);
  }

  public static reverseString(str: string): string {
    let result: string = "";
    let arr: Array<string> = str.split(" ");
    for (let i = 0; i < arr.length; i++) {
      let word = arr[i];
      let reverseWord = "";
      for (let j = word.length - 1; j >= 0; j--) {
        reverseWord += word.charAt(j);
      }
      result += reverseWord + " ";
    }
    return result;
  }

  public static makeLowerCase(str: string): string {
    let lowerCase: string = "";
    for (let i = 0; i < str.length; i++) {
      let ch: string = str.charAt(i);
      if (ch >= "A" && ch <= "Z") {
        ch = String.fromCharCode(ch.charCodeAt(0) + 32);
      }
      lowerCase += ch;
    }
    return lowerCase.trim();
  }
}

ReversEachStringinSentence.main();
