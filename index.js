let score = 0;

// Quest 1
const selectionInput1 =
  prompt(`Question 1: What animal can be born already pregnant?
[1] Frog 
[2] Panda 
[3] Aphid 
`);

const selection1 = Number(selectionInput1);

if (Number.isNaN(selection1) || selection1 < 1 || selection1 > 3) {
  alert("You must enter a number between 1 and 3");
} else if (selection1 === 3) {
  alert("Nice job, maybe you are an expert!");
  score++;
} else {
  alert("You are wrong buddy, it was Aphid");
}

// Quest 2
const selectionInput2 = prompt(`Question 2: Which animal has 3 hearts?
[1] Squid 
[2] Octopus 
[3] Crocodile
`);

const selection2 = Number(selectionInput2);

if (Number.isNaN(selection2) || selection2 < 1 || selection2 > 3) {
  alert("You must enter a number between 1 and 3");
} else if (selection2 === 2) {
  alert("Nice job, maybe you are an expert!");
  score++;
} else {
  alert("You are wrong buddy, it was Octopus");
}

// Quest 3
const selectionInput3 = prompt(`Question 3: What animal can detect Cancer?
[1] Pigeon 
[2] Dog 
[3] Mouse
`);

const selection3 = Number(selectionInput3);

if (Number.isNaN(selection3) || selection3 < 1 || selection3 > 3) {
  alert("You must enter a number between 1 and 3");
} else if (selection3 === 1) {
  alert("Nice job, maybe you are an expert!");
  score++;
} else {
  alert("You are wrong buddy, it was Pigeon");
}

if (score === 0) {
  alert(`You scored ${score}/3. Honeslty, get into robotics!`);
} else if (score === 3) {
  alert(
    `You scored ${score}/3. Perfect score! David Attenborough, Morgan Freeman and Steve Irwin would be proud!`,
  );
} else {
  alert(
    `You scored ${score}/3. Good effort, go to a zoo and read the exhibit labels.. `,
  );
}
