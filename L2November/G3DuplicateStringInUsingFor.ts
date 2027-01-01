class DuplicateStringInUsingFor {
  public static main(): void {
    let arr: string[] = ["pune", "pune", "mum bai", "mu m bai", "chen nai", "chennai"];
    arr = this.removeSpaceMakeLowerCase(arr);
    console.log(arr);
    this.findDuplicateString(arr);
  }
  public static findDuplicateString(arr: string[]) {
    for (let i = 0; i < arr.length; i++) {
      let count: number = 1;
      if (arr[i] === "0") {
        continue;
      }
      for (let j = i + 1; j < arr.length; j++) {
        if (arr[i] === arr[j]) {
          count++;
          arr[j] = "0";
        }
      }
      if (arr[i] != "0" && count > 1) {
        console.log(arr[i], " = ", count);
      }
    }
  }

  public static removeSpaceMakeLowerCase(arr: string[]): string[] {
    for (let i = 0; i < arr.length; i++) {
      let word: string = arr[i];
      let lowerCase = "";
      for (let j = 0; j < word.length; j++) {
        let ch: string = word.charAt(j);
        if (ch != " ") {
          if (ch >= "A" && ch <= "Z") {
            ch = String.fromCharCode(ch.charCodeAt(0) + 32);
          }
          lowerCase += ch;
        }
        arr[i] = lowerCase;
      }
    }
    return arr;
  }
}

DuplicateStringInUsingFor.main();
