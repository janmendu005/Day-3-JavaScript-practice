// Problem 1:
const nums1 = [1, 2, 3];
const nums2 = [...nums1, 4, 5];

console.log(nums2);

// Problem 2:
const colors = ["Red", "Blue"];
const allColors = [...colors, "Green"];

console.log(allColors);

// Problem 3:
const fruits = ["Apple", "Banana"];
const copiedFruits = [...fruits];

console.log(copiedFruits);

// Problem 4:
const student = {
  name: "Rahul"
};
const updatedStudent = {
  ...student,
  course: "B.Tech"
};

console.log(updatedStudent);

// Problem 5:
const laptop = {
  brand: "Dell",
  ram: "16GB"
};

const upgradedLaptop = {
  ...laptop,
  ram: "32GB"
};

console.log(upgradedLaptop);