class Q5 {
  public static main() {
    for (let i = 1; i <= 4; i++) {
      let line = "";
      for (let j = 2; j <= i; j++) {
        line += " ";
      }
      for (let k = 4; k >= i; k--) {
        line += "*";
      }
      console.log(line);
    }
  }
}
Q5.main();
