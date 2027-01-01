class P7 {
  public static main() {
    for (let i = 1; i <= 4; i++) {
      let ch: string = i % 2 == 0 ? "&" : "*";
      let line: string = "";
      for (let j = 1; j <= i; j++) {
        line += ch;
      }
      console.log(line);
    }

    for (let i = 1; i <= 3; i++) {
      let ch: string = i % 2 == 0 ? "&" : "*";
      let line: string = "";
      for (let j = 3; j >= i; j--) {
        line += ch;
      }
      console.log(line);
    }
  }
}

P7.main();
