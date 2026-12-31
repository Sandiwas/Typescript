class KeepSpaceReverseString {
  public static main(): void {
    let str: string = "Automaton is Fun";
    str = this.makeLowerCase(str);
    console.log(str);
    str = this.keepSpaceAndReverseSentnceAndEachString(str);
    console.log(str);
  }

  public static keepSpaceAndReverseSentnceAndEachString(str: string): string {
    let arr: string[] = str.split("");
    let result: string[] = new Array<string>(arr.length);
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] === " ") {
        result[i] = arr[i];
      }
    }
    let j = arr.length - 1;
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] !== " ") {
        while (arr[j] === " ") {
          j--;
        }
        result[j] = arr[i];
        j--;
      }
    }
    return result.join("");
  }

  public static makeLowerCase(str: string): string {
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

KeepSpaceReverseString.main();