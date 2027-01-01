class Q3 {
  public static main() {
    for (let i = 1; i <= 4; i++) {
      let line = "";
      for (let j = 4; j >= i; j--) {
        line += "*";
      }
      console.log(line);
    }
  }
}

Q3.main();
