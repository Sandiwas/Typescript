class Q9 {
  public static main() {
    for (let i = 1; i <= 4; i++) {
      let line = "";
      for (let j = 3; j >= i; j--) {
        line += " ";
      }
      for (let k = 1; k <= i; k++) {
        line += "*";
      }
      for (let l = 2; l <= i; l++) {
        line += "*";
      }
      console.log(line);
    }
  }
}

Q9.main();
