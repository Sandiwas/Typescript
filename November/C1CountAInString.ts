class CountAInString {
  public static main(): void {
    let str: string = "Sandip Gahudas Wasekar";
    const countOfA = this.countAInString(str);
    console.log(countOfA);
  }
  public static countAInString(str: string): number {
    let lowerCase: string = "";
    let countA: number = 0;
    for (let i = 0; i < str.length; i++) {
      let ch: string = str.charAt(i);
      if (ch !== " ") {
        if (ch >= "A" && ch <= "Z") {
          ch = String.fromCharCode(ch.charCodeAt(0) + 32);
        }
        lowerCase += ch;
        if (ch === "a") {
          countA++;
        }
      }
    }
    console.log(lowerCase);

    return countA;
  }
}

CountAInString.main();
