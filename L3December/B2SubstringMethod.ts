class SubstringMethod {
  public static main(): void {
    let str: string = "Automatiom";
    this.substring(str,0,4)
  }

  public static substring(str: string, start: number, end: number) {
    if (str === null || str.length === 0) {
      throw new Error("Input is Null or Empty");
    }

    if (start < 0 || start > end || end > str.length) {
      throw new Error("Invlid Indexes");
    }
    let result = "";
    for (let i = start; i < end; i++) {
      result += str.charAt(i);
    }
    console.log(result);
  }
}


SubstringMethod.main();