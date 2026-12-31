class ReverseSentence {
  public static main() {
    let str: string = "Automation Is Fun";
    str = this.makeLowerCase(str);
    console.log(str);
    str= this.revrseSentence(str);
    console.log(str);
    
  }

  public static revrseSentence(str: string): string {
    let result = "";
    let arr: string[] = str.split(" ");
    for (let i = arr.length - 1; i >= 0; i--) {
      result += arr[i] + " ";
    }
    return result;
  }

  public static makeLowerCase(str: string) {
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
