class DuplicateStringInSentenceUsingSet {
  public static main(): void {
    let str: string = "I am learning LEarning java java";
    str = this.removeSpaceMakeLowerCase(str);
    console.log(str);
    this.findDuplicateStringInSentence(str);
  }
  public static removeSpaceMakeLowerCase(str: string) {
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

  public static findDuplicateStringInSentence(str: string) {
    let duplicate: string[] = [];
    let arr: string[] = str.split(" ");
    let mySet: Set<string> = new Set<string>();
    for (let ele of arr) {
      if (mySet.has(ele)) {
        duplicate.push(ele);
      } else {
        mySet.add(ele);
      }
    }
    console.log("Duplicate string in senttemce : ", duplicate.join(" "));
    console.log("Unique string in sentence : ", Array.from(mySet)); //convert iterable into array
  }
}

DuplicateStringInSentenceUsingSet.main();
