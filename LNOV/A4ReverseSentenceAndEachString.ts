class A4ReverseSentenceAndEachString {
  public static main(): void {
    let str = "Automation Is Fun";
    str = this.makeLowerCase(str);
    console.log(str);
    str = this.reverseSentenceAndEachWord(str);
    console.log(str);
  }

  public static reverseSentenceAndEachWord(str: string): string {
    const arr: string[] = str.split(" ");
    let result: string = "";
    for (let i = arr.length - 1; i >= 0; i--) {
      const word: string = arr[i];
      let reverseString: string = "";
      for (let j = word.length - 1; j >= 0; j--) {
        reverseString += word.charAt(j);
      }
      result += reverseString + " ";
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
    return lowerCase;
  }
}

A4ReverseSentenceAndEachString.main();

// automation is fun
// nuf si noitamotua
