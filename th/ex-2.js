const romanToInt = function (s) {
  const romanMap = {
    'I': 1,
    'V': 5,
    'X': 10,
    'L': 50,
    'C': 100,
    'D': 500,
    'M': 1000
  };

  let total = 0;

  for (let i = 0; i < s.length; i++) {
    let currentVal = romanMap[s[i]];
    let nextVal = romanMap[s[i + 1]];

    // ถ้าตัวปัจจุบันน้อยกว่าตัวถัดไป (เช่น IV, IX, XL)
    if (nextVal > currentVal) {
      total -= currentVal; // นำไปลบออก
    } else {
      total += currentVal; // กรณีปกติ นำไปบวกเข้า
    }
  }

  return total;
};

const result1 = romanToInt("III"); // 3
console.log(result1);

const result2 = romanToInt("LVIII"); // 58
console.log(result2);

const result3 = romanToInt("MCMXCIV"); //1994
console.log(result3);
