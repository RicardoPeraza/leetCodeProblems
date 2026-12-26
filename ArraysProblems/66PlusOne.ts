function plusOne(digits: number[]): number[] {
   
   
   let result = BigInt(digits.join(""));
   let res;
   res = result + BigInt(1);
   const arr = Array.from(String(res),Number)
   
   return arr;
};