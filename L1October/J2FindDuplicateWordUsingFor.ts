class J2FindDuplicateWordUsingFor {
  public static main() {
    let str: string = "I am learning learning java java";
    str = this.removeSpaceMake(str);
    console.log(str);
    this.finduplicateWord(str);
  }

  public static finduplicateWord(str: string) {
    let arr: string[] = str.split(" ");
    for (let i = 0; i < arr.length; i++) {
      let count = 1;
      if (arr[i] === "0") {
        continue;
      }
      for (let j = i + 1; j < arr.length; j++) {
        if (arr[i] === arr[j]) {
          count++;
          arr[j] = "0";
        }
      }
      if (count > 1 && arr[i] != "0") {
        console.log(count, "= ", arr[i]);
      }
    }
  }

  public static removeSpaceMake(str: string): string {
    let lowerCase = "";
    for (let i = 0; i < str.length; i++) {
      let ch: string = str.charAt(i);
      if (ch >= "A" && ch <= "Z") {
        ch = String.fromCharCode(ch.charCodeAt(i) + 32);
      }
      lowerCase += ch;
    }
    return lowerCase;
  }
}

J2FindDuplicateWordUsingFor.main();
