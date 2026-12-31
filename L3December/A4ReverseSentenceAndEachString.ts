class ReverseSentenceAndEachString {
  public static main(): void {
    let str = "Automation Is Fun";
    str = this.makeLowerCase(str);
    console.log(str);
    str = this.reverseSentenceEachWord(str);
    console.log(str);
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
    return lowerCase;
  }

  public static reverseSentenceEachWord(str: string):string {
    let arr: string[] = str.split(" ");
    let result: string = "";
    for (let i = arr.length-1; i >= 0; i--) {
      let word: string = arr[i];
      let reverseString = "";
      for (let j = word.length - 1; j >= 0; j--) {
        reverseString = reverseString + word.charAt(j);
      }
      result += reverseString + " ";
    }
    return result;
  }
}


ReverseSentenceAndEachString.main();