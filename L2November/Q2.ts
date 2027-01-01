class Q2 {
  public static main() {
    for (let i = 1; i <= 4; i++) {
      let line = "";
      for (let j = 1; j <= i; j++) {
        line += "*";
      }
      console.log(line);
    }
  }
}

Q2.main();
