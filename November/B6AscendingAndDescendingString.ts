class AscendingAndDescendingString {
  public static main(): void {
    let str: string = "Automat ion";
    str=this.removeSpaceMakeLowerCase(str);
    console.log(str);
    
    const acending= this.acensingOrder(str);
    console.log(acending);
    
    const decending= this.decendingOrder(str);
    console.log(decending);
    

  }

  public static acensingOrder(str: string): string {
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
    let acending: string = "";
    for (let char of arr) {
      acending += char;
    }
    return acending;
  }
  public static decendingOrder(str: string) {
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
    let decending: string = "";
    for (let char of arr) {
      decending += char;
    }
    return decending;
  }

  public static removeSpaceMakeLowerCase(str: string): string {
    let lowerCase: string = "";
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