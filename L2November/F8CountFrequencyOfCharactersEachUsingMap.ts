class CountFrequencyOfCharactersEachUsingMap {
  public static main() {
    let str: string = "Automa tion";
    str = this.removeSpaceMakeLowerCase(str);
    console.log(str);
    this.findDuplicateFreqencyOfchar(str);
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

  public static findDuplicateFreqencyOfchar(str: string) {
    let arr: string[] = str.split("");

    let map: Map<string, number> = new Map<string, number>();
    let count = 1;
    for (let i = 0; i < arr.length; i++) {
      if (!map.has(arr[i])) {
        map.set(arr[i], count);
      } else {
        map.set(arr[i], map.get(arr[i])! + count);
      }
    }
    for (let key of map.keys()) {
      if (map.get(key)! >= 1) {
        console.log(key, " = ", map.get(key));
      }
    }
  }
}

CountFrequencyOfCharactersEachUsingMap.main();
