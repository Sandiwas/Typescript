class ReverseSentence {
  public static main(): void {
    let str: string = "Automation Is Fun";
    str = this.makeLaoerCase(str);
    console.log(str);
    str=this.reverseSentence(str);
    console.log(str);
    
  }

  public static reverseSentence(str: string): string {
    let result: string = "";
    //const arr: string[] = str.split(" ");
    const arr: Array<string> = str.split(" ");

    for (let i = arr.length - 1; i >= 0; i--) {
      result += arr[i] + " ";
    }
    return result.trim();
  }

  public static makeLaoerCase(str: string): string {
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

ReverseSentence.main();
