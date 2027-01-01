class AlternateAtoZ {
  public static main(): void {
    let result: string = "";
    for (let ch = "a".charCodeAt(0); ch < "z".charCodeAt(0); ch++) {
      result += String.fromCharCode(ch)+" ";
    }
    console.log(result);
    
  }
}


AlternateAtoZ.main();