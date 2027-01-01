class P2 {
  public static main() {
    for (let i = 1; i <= 4; i++) {
      let ch: string = i % 2 == 0 ? "*" : "&";
      let line = "";
      for (let j = 1; j <= i; j++) {
        line += ch;
      }
      console.log(line);
    }
  }
}


P2.main();