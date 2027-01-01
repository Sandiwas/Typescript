class P5 {
  public static main() {
    for (let i = 1; i <= 4; i++) {
      let line = " ";
      for (let j = 2; j <= i; j++) {
        line += " ";
      }
      let ch: string = i % 2 == 0 ? "*" : "&";
      for (let k = 4; k >= i; k--) {
        line += ch;
      }
      console.log(line);
    }
  }
}

P5.main();
