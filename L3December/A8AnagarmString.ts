class AnagramString {
  public static main(): void {
    let str1: string = "earth";
    let str2: string = "heart";
    str1 = this.removeSpaceMakeLowerCase(str1);
    str2 = this.removeSpaceMakeLowerCase(str2);

    let arr1: string[] = str1.split("");
    let arr2: string[] = str2.split("");
    this.sort(arr1);
    this.sort(arr2);
    this.isAnaagramString(arr1, arr2);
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

  public static sort(arr: string[]) {
    let n: number = arr.length;
    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        if (arr[j] > arr[j + 1]) {
          let temp = arr[j];
          arr[j] = arr[j + 1];
          arr[j + 1] = temp;
        }
      }
    }
  }

  public static isEqual(arr1: string[], arr2: string[]): boolean {
    if (arr1.length !== arr2.length) {
      return false;
    }
    for (let i = 0; i < arr1.length; i++) {
      if (arr1[i] !== arr2[i]) {
        return false;
      }
    }
    return true;
  }

  public static isAnaagramString(arr1: string[], arr2: string[]) {
    if (this.isEqual(arr1, arr2)) {
      console.log("String is Anagram");
    } else {
      console.log("String is not Anagram");
    }
  }
}

AnagramString.main();
