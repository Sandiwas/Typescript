class CountAInString {
  public static main(): void {
    let str: string = "Sandip Gahudas Wasekar";
    this.countA(str);
  }

  public static countA(str: string) {
    let countOfA: number = 0;
    let lowerCase: string = "";
    for (let i = 0; i < str.length; i++) {
      let ch: string = str.charAt(i);
      if (ch !== " ") {
        if (ch >= "A" && ch <= "Z") {
          ch = String.fromCharCode(ch.charCodeAt(0) + 32);
        }
        if (ch === "a") {
          countOfA++;
        }
        lowerCase += ch;
      }
    }
    console.log(lowerCase);
    console.log(`count of A is ${countOfA}`);
  }
}

CountAInString.main();
