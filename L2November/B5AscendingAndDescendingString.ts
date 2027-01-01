class AscendingAndDescendingString {
  public static main(): void {
    let str: string = "Automat ion";
    str = this.removeSpaceMakeLowerCase(str);
    const acending = this.acendingOrder(str);
    const decending = this.decendingOrder(str);
    console.log(acending);
    console.log(decending);
  }

  public static acendingOrder(str: string): string {
    let arr: string[] = str.split("");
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
    return arr.join("");
  }

  public static decendingOrder(str: string): string {
    let arr: string[] = str.split("");
    let n: number = arr.length;
    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        if (arr[j] < arr[j + 1]) {
          let temp = arr[j];
          arr[j] = arr[j + 1];
          arr[j + 1] = temp;
        }
      }
    }
    return arr.join("");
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

AscendingAndDescendingString.main();
