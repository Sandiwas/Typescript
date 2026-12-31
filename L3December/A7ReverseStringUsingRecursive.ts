class ReverseStringUsingRecursive {
  public static main() {
    let str = "java";
    str = this.reverseStringRecursive(str);
    console.log(str);
  }

  public static reverseStringRecursive(str: string): string {
    if (str.length === 0) {
      return str;
    }
    return this.reverseStringRecursive(str.substring(1)) + str.charAt(0);
  }
}

ReverseStringUsingRecursive.main();
