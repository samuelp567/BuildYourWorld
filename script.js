// My World: The Thing (1982)
const humans = [];
humans[0] = "Mac";
humans.push("Cooper");
humans.unshift("Clark");
console.log(humans[1]);
humans.pop();
humans.shift();
console.log(humans);
const human =[
    "Mac","Childs","Nauls"
];
const things =[
    "Blair","Dog"
];
let cast = human.concat(things);
console.log(cast);
console.log(cast.slice(2,4));
const worldItems = [
    {
        name: "Helicopter",
        explosive: true,
        destroyed: true
    },
    {
        name: "Pistol",
        explosive:true,
        destroyed: false
    },
    {
        name: "Dynamite",
        explosive: true,
        destroyed:true
    }
]
console.log(worldItems[0]);
console.log(worldItems[1].name);
worldItems[1].name = "Flamethrower";
