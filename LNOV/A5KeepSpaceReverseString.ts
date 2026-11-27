class A5KeepSpaceReverseString {
  public static main(): void {
    let str: string = "Automaton is Fun";
   str=  this.reverseStringAndKeepSpace(str);
   console.log(str);
   
  }

  public static reverseStringAndKeepSpace(str: string):string {
    const result: Array<string> = new Array<string>(str.length);
    const arr: string[] = str.split("");
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] === " ") {
        result[i] = arr[i];
      }
    }
    let j = arr.length - 1;
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] !== " ") {
        while (arr[j] === " ") {
          j--;
        }
        result[j] = arr[i];
        j--;
      }
    }
    return result.join("");
  }
}

A5KeepSpaceReverseString.main();

//nufsinota mo tua