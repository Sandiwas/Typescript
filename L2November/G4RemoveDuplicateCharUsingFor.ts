class RemoveDuplicateCharUsingFor {
  public static main(): void {
    let str = "AutO mation";
    str = this.removeSpaceMakeLowerCase(str);
    console.log(str);
    this.removeDuplicareCharUsingFor(str);
  }

  public static removeDuplicareCharUsingFor(str: string) {
    let arr: string[] = str.split("");
    // let result: string[] = [];
    let result: string = "";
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
        // result.push(arr[i]);
        result += arr[i];
      }
    }
    //console.log(result.join(""));
    console.log(result);
  }

  public static removeSpaceMakeLowerCase(str: string): string {
    let lowerCase: string = "";
    for (let i = 0; i < str.length; i++) {
      let ch: string = str.charAt(i);
      if (ch !== " ") {
        if (ch >= "A" && ch <= "Z") {
          ch = String.fromCharCode(ch.charCodeAt(0) + 32);
        }
        lowerCase += ch;
      }
    }
    return lowerCase;
  }
}

RemoveDuplicateCharUsingFor.main();
