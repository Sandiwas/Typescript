class ReverseString {
  public static main(): void {
    let str: string = "Hello";
    str = this.revrseString(str);
    console.log(str);
  }
  public static revrseString(str: string): string {
    let result: string = "";
    result = str.split("").reverse().join("").trim();
    return result;
  }
}


ReverseString.main();