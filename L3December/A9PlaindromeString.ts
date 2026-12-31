class PalindromeString {
  public static main() {
    let str: string = "Rad ar";
    str=this.removeSpaceMakeLowerCase(str);
    console.log(str);
    this.palindromeString(str);
    
  }

  public static palindromeString(str: string) {
    if (str === this.reverseString(str)) {
      console.log("Given string is palindrome string");
    } else {
      console.log("Given string is not palindrome string");
    }
  }

  public static reverseString(str: string): string {
    let result = "";
    for (let i = str.length - 1; i >= 0; i--) {
      result += str.charAt(i);
    }
    return result;
  }

  public static removeSpaceMakeLowerCase(str: String): string {
    let lowerCase = "";
    for (let i = 0; i < str.length; i++) {
      let ch: string = str.charAt(i);
      if (ch != " ") {
        if (ch >= "A" && ch <= "Z") {
          ch = String.fromCharCode(ch.charCodeAt(0) + 32);
        }
        lowerCase += ch;
      }
    }
    return lowerCase;
  }
}


PalindromeString.main();