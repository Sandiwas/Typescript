class DuplicateCharInUsingSet {
  public static main() {
    let str: string = "Program  ming";
    str = this.removeSpaceMakeLowerCase(str);
    console.log("Remove Space and lowerCase string : ",str);
    this.printDuplicateCharInStringUsingSet(str);
  }

  public static printDuplicateCharInStringUsingSet(str: string) {
    let arr: string[] = str.split("");
    let duplicate: string[] = [];
    let mySet: Set<string> = new Set<string>();
    for (let ele of arr) {
      if (mySet.has(ele)) {
        duplicate.push(ele);
      } else {
        mySet.add(ele);
      }
    }

    console.log("Duplicare char in string : ",duplicate.join(" "));
    console.log("Unique char in string : ",Array.from(mySet)); //convert iterable (like set )into array 
     
    
  }

  public static removeSpaceMakeLowerCase(str: string): string {
    let lowerCase = "";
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
DuplicateCharInUsingSet.main();