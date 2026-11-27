class ReverseSentence {
  public static main(): void {
    let str: string = "Automation is Fun";
    str = this.removeSpaceMakeLowerCase(str);
    console.log(str);
    str=this.reverseSentence(str);
    console.log(str);
    
  }

  public static reverseSentence(str: string):string {
    const arr: string[] = str.split(" ");
    let result: string = "";
    for (let i = arr.length - 1; i >= 0; i--) {
      result += arr[i] + " ";
    }
    return result;
  }

  public static removeSpaceMakeLowerCase(str: string): string {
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

ReverseSentence.main();
