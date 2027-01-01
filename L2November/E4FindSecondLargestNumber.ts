class FindSecondLargestNumber {
  public static main(): void {
    let arr: number[] = [10, 15, 22, 21, 30, 10, 20];
    this.findSecondLargestNumber(arr);
  }

  public static findSecondLargestNumber(arr: number[]) {
    if (arr.length < 2) {
      console.log("Invalid input");
      return;
    }
    let largest: number = Number.MIN_SAFE_INTEGER;
    let second: number = Number.MIN_SAFE_INTEGER;
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] > largest) {
        second = largest;
        largest = arr[i];
      } else if (arr[i] > second && arr[i] != largest) {
        second = arr[i];
      }
    }
    if(second === Number.MIN_SAFE_INTEGER){
        console.log("No second largest number in array");
    }else{
        console.log(`Second largest number in array is : ${second}`);
        
    }
  }
}


FindSecondLargestNumber.main();
