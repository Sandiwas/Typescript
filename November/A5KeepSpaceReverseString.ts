class KeepSpaceReverseString {
  public static main(): void {
    let str: string = "Automaton is Fun";
    str = this.makeLowerCase(str);
    console.log(str);
    str = this.keepSpaceSamePositionAndReverseString(str);
    console.log(str);
  }

  public static makeLowerCase(str: string): string {
    let lowerCase = "";
    for (let i = 0; i < str.length; i++) {
      let ch = str.charAt(i);
      if (ch >= "A" && ch <= "Z") {
        ch = String.fromCharCode(ch.charCodeAt(0) + 32);
      }
      lowerCase += ch;
    }
    return lowerCase;
  }

  public static keepSpaceSamePositionAndReverseString(str: string): string {
    let arr: string[] = str.split("");
    let result: Array<string> = new Array<string>(str.length);
    for (let i = 0; i < str.length; i++) {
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
}

KeepSpaceReverseString.main();
