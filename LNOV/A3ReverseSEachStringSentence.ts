class A3ReversEachStringinSentence {
  public static main(): void {
    let str: string = "Automation Is Fun";
    str= this.reverseWordInSentence(str);
    console.log(str);
    
  }

  public static reverseWordInSentence(str: string) {
    const arr: string[] = str.split(" ");
    let result: string = "";
    for (let i = 0; i < arr.length; i++) {
      const word: string = arr[i];
      let reverseWord: string ="";
      for (let j = word.length - 1; j >= 0; j--) {
        reverseWord = reverseWord + word.charAt(j);
      }
      result = result + reverseWord + " ";
    }
    return result;
  }
}


A3ReversEachStringinSentence.main();