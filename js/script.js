let i = 1;
while (i <= 10) {
    console.log(i)
    i++
}

for (let i = 2; i <= 20; i++) {
    if (i % 2 === 0) {
        continue
    }
    console.log(i)
}

for (let i = 1; i <= 10; i++) {
  console.log(`7 x ${i} = ${7 * i}`);
}

const n = 15; 

for (let i = 1; i <= 100; i++) {
  if (i >= n) {
    break; 
  }
  console.log(i);
}

let a = 1

while (a <= 20) {
  if (a % 3 === 0) {
    a++;       
    continue; 
  }
  console.log(a);
  a++
}
