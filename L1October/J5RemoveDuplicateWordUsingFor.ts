class RemoveDuplicateWordUsingFor {
  public static main() {
    let str: string = "I am learning learning java java";
    str = this.removeSpaceMake(str);
    console.log(str);
    this.removeDuplicteString(str);
  }

  public static removeDuplicteString(str: string) {
    let result = "";
    let arr: string[] = str.split(" ");
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] === "0") {
        continue;
      }
      for (let j = i + 1; j < arr.length; j++) {
        if (arr[i] === arr[j]) {
          arr[j] = "0";
        }
      }
      if (arr[i] != "0") {
        result += arr[i] + " ";
      }
    }
    console.log("after remove Duplicate string in sentence : ", result);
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

RemoveDuplicateWordUsingFor.main();
