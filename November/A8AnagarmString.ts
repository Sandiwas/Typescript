class AnagramString {
  public static main(): void {
    let str1: string = "heart";
    let str2: string = "earth";

    const arr1: string[] = str1.split("");
    const arr2: string[] = str2.split("");

    this.sort(arr1);
    this.sort(arr2);
    this.isAnagramString(arr1, arr2);
  }

  public static isAnagramString(arr1: string[], arr2: string[]) {
    if (this.isEquals(arr1, arr2)) {
      console.log("String is Anagarm");
    } else {
      console.log("String is not Anagarm");
    }
  }

  public static isEquals(arr1: string[], arr2: string[]): boolean {
    if (arr1.length !== arr2.length) {
      return false;
    }
    for (let i = 0; i < arr1.length; i++) {
      if (arr1[i] !== arr2[i]) return false;
    }
    return true;
  }

  public static removeSpaceMakeLowerCase(str: string) {
    let lowerCase: string = "";
    for (let i = 0; i < str.length; i++) {
      let ch = str.charAt(i);
      if (ch !== " ") {
        if (ch >= "A" && ch <= "Z") {
          ch = String.fromCharCode(ch.charCodeAt(0) + 32);
        }
        lowerCase += ch;
      }
      return lowerCase;
    }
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
}

AnagramString.main();
