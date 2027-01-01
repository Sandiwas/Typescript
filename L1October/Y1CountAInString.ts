class removeAfromString {
  public static main(): void {
    let str = "Sandip Gahudas Wasekar";
    str = this.removeAFromString(str);
    console.log(str);
  }

  public static removeAFromString(str: string): string {
    let lowerCase: string = "";
    let result: string = "";
    let count: number = 0;
    for (let i = 0; i < str.length; i++) {
      let ch: string = str.charAt(i);
      if (ch != " ") {
        if (ch >= "A" && ch <= "Z") {
          ch = String.fromCharCode(ch.charCodeAt(0) + 32);
        }
        if (ch === "a") {
          count++;
        }
        lowerCase += ch;
      }
    }
    console.log("count of a is : ", count);

    return result;
  }
}

removeAfromString.main();
