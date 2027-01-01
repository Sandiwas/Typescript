class RemoveDuplicateCharUsingSet {
  public static main(): void {
    let str: string = "Automat ion";
    str = this.removeSpaceMakeLowerCase(str);
    console.log(str);
    this.removeDulicateCharUsingSet(str);
  }

  public static removeDulicateCharUsingSet(str: string) {
    let duplicate: string[] = [];
    let arr: string[] = str.split("");
    let mySet: Set<string> = new Set<string>();
    for (let ele of arr) {
      if (mySet.has(ele)) {
        duplicate.push(ele);
      } else {
        mySet.add(ele);
      }
    }

    console.log("After removing the duplicate char : ", Array.from(mySet).join(""));
  }

  public static removeSpaceMakeLowerCase(str: string): string {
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

RemoveDuplicateCharUsingSet.main();
