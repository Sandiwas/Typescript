class P92 {
  public static main() {
    for (let i = 1; i <= 4; i++) {
      let line = "";
      for (let j = 2; j <= i; j++) {
        line += " ";
      }
      let ch: string = i % 2 == 0 ? "*" : "&";
      for (let k = 4; k >= i; k--) {
        line += ch;
      }
      for (let l = 3; l >= i; l--) {
        line += ch;
      }
      console.log(line);
    }
  }
}

P92.main();
