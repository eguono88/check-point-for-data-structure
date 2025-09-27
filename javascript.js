alert("javascript is working");
console.log(1 + 9);

function distinctsum(set1, set2) {
  let sum = 0;
  // Add elements from set1 that are not in set2
  for (let i = 0; i < set1.length; i++) {
    let found = false;
    for (let j = 0; j < set2.length; j++) {
      if (set1[i] === set2[j]) found = true;
      break;
    }
  }

  // Add elements from set2 that are not in set1
  for (let i = 0; i < set2.length; i++) {
    let found = false;
    for (let j = 0; j < set1.length; j++) {
      if (set2[i] === set1[j]) found = true;
      break;
    }
  }
  if (!found) {
    sum += set2[i];
  }
}
