class AcendingAndDecendingString {
  public static main(): void {
    let str: string = "Automat ion";
    str = this.removeSpaceMakeLowerCase(str);
    console.log(str);
    let arr: string[] = str.split("");

    let acending = this.acendingOrder(arr);
    let decending = this.decendingOrder(arr);
    console.log("acending", acending);
    console.log("decending", decending);
  }

  public static acendingOrder(arr: string[]): string {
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

  public static decendingOrder(arr: string[]): string {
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

AcendingAndDecendingString.main();
