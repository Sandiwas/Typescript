class P8 {
  public static main() {
    for (let i = 1; i <= 4; i++) {
      let line = "";
      for (let j = 3; j >= i; j--) {
        line += " ";
      }
      let ch: string = i % 2 == 0 ? "& " : "* ";
      for (let k = 1; k <= i; k++) {
        line += ch;
      }
      console.log(line);
    }

    
    for (let i = 1; i <= 4; i++) {
      let line = "";
      for (let j = 1; j <= i; j++) {
        line += " ";
      }
      let ch: string = i % 2 == 0 ? "& " : "* ";
      for (let k = 3; k >= i; k--) {
        line += ch;
      }
      console.log(line);
    }
  }
}


P8.main();
