class AlternateAtoZ {
  public static main(): void {
    let result: string = "";
    for (let ch = "A".charCodeAt(0); ch <= "Z".charCodeAt(0); ch++) {
      result = result + String.fromCharCode(ch) + " ";
    }
    console.log(result);
  }
}
AlternateAtoZ.main();
