class RemoveDuplicateCharUsingFor {
  public static main() {
    let str: string = "Automa tion";
    str = this.removeSpaceMakeLowerCase(str);
    console.log(str);
    this.removeDuplicateChar(str);
  }

  public static removeDuplicateChar(str: string) {
    let result: string = "";
    let arr: string[] = str.split("");
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] === "0") {
        continue;
      }
      for (let j = i + 1; j < arr.length; j++) {
        if (arr[i] === arr[j]) {
          arr[j] = "0";
        }
      }
      if (arr[i] !== "0") {
        result += arr[i];
      }
    }
    console.log("String after remove Duplicare Char ", result);
  }
  public static removeSpaceMakeLowerCase(str: string) {
    let lowerCase = "";
    for (let i = 0; i < str.length; i++) {
      let ch: string = str.charAt(i);
      if (ch != " ") {
        if (ch >= "A" && ch <= "Z") {
          ch = String.fromCharCode(ch.charCodeAt(i) + 32);
        }
        lowerCase += ch;
      }
    }
    return lowerCase;
  }
}
RemoveDuplicateCharUsingFor.main();
