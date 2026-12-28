class AlternateAtoZ {
  public static main(): void {
    const str = this.AlternetChar();
    console.log(str);
  }

  public static AlternetChar(): string {
    let result: string = "";
    for (let ch = "a".charCodeAt(0); ch <= "z".charCodeAt(0); ch += 2) {
      result += String.fromCharCode(ch) + " ";
    }
    return result;
  }
}

AlternateAtoZ.main();
