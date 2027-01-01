class RemoveDuplicateCharUsingArrayList {
  public static main(): void {
    let str: string = "Program ming";
    str = this.rmeoveSpaceMakeLowerCase(str);
    console.log(str);
    str = this.removeDuplicare(str);
    console.log(str);
  }

  public static removeDuplicare(str: string): string {
    let arr: string[] = str.split("");
    let list: string[] = new Array<string>();

    for (let i = 0; i < arr.length; i++) {
      if (!list.includes(arr[i])) {
        list.push(arr[i]);
      }
    }
    return list.join("");
  }
  public static rmeoveSpaceMakeLowerCase(str: string): string {
    let lowerCase = "";
    for (let i = 0; i < str.length; i++) {
      let ch: string = str.charAt(i);
      if (ch != " ") {
        if (ch >= "A" && ch <= "Z") {
          ch = String.fromCharCode(ch.charCodeAt(0) + 32);
        }
        lowerCase += ch;
      }
    }
    return lowerCase;
  }
}

RemoveDuplicateCharUsingArrayList.main();
