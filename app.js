// local reviews data
const reviews = [
  {
    id: 1,
    name: "susan smith",
    job: "web developer",
    img: "https://res.cloudinary.com/diqqf3eq2/image/upload/v1586883334/person-1_rfzshl.jpg",
    text: "I'm baby meggings twee health goth +1. Bicycle rights tumeric chartreuse before they sold out chambray pop-up. Shaman humblebrag pickled coloring book salvia hoodie, cold-pressed four dollar toast everyday carry",
  },
  {
    id: 2,
    name: "anna johnson",
    job: "web designer",
    img: "https://res.cloudinary.com/diqqf3eq2/image/upload/v1586883409/person-2_np9x5l.jpg",
    text: "Helvetica artisan kinfolk thundercats lumbersexual blue bottle. Disrupt glossier gastropub deep v vice franzen hell of brooklyn twee enamel pin fashion axe.photo booth jean shorts artisan narwhal.",
  },
  {
    id: 3,
    name: "peter jones",
    job: "intern",
    img: "https://res.cloudinary.com/diqqf3eq2/image/upload/v1586883417/person-3_ipa0mj.jpg",
    text: "Sriracha literally flexitarian irony, vape marfa unicorn. Glossier tattooed 8-bit, fixie waistcoat offal activated charcoal slow-carb marfa hell of pabst raclette post-ironic jianbing swag.",
  },
  {
    id: 4,
    name: "bill anderson",
    job: "the boss",
    img: "https://res.cloudinary.com/diqqf3eq2/image/upload/v1586883423/person-4_t9nxjt.jpg",
    text: "Edison bulb put a bird on it humblebrag, marfa pok pok heirloom fashion axe cray stumptown venmo actually seitan. VHS farm-to-table schlitz, edison bulb pop-up 3 wolf moon tote bag street art shabby chic. ",
  },
];
let count = 0;
let person_img = document.querySelector(".person-img");
let author = document.querySelector(".author");
let jobs = document.querySelector(".job");
let info = document.querySelector(".info");
let pr_btn = document.querySelector(".prev-btn");
let ne_btn = document.querySelector(".next-btn");
let sub_btn = document.querySelector(".random-btn");
sub_btn.addEventListener("click", getRandomIT);

function getRandomIT() {
  let a = Math.floor(Math.random() * reviews.length);
  person_img.src = reviews[a].img;
  author.innerHTML = reviews[a].name;
  jobs.innerHTML = reviews[a].job;
  info.innerHTML = reviews[a].text;
  console.log(reviews[a]);
}
ne_btn.addEventListener('click',nextButton )
function nextButton() {
  count++
  if(count>reviews.length-1){
    count=0
  }
 person_img.src = reviews[count].img;
  author.innerHTML = reviews[count].name;
  jobs.innerHTML = reviews[count].job;
  info.innerHTML = reviews[count].text;
}
pr_btn.addEventListener('click',prevButton)
function prevButton() {
  count--
  if(count<0){
    count=reviews.length-1
  }
 person_img.src = reviews[count].img;
  author.innerHTML = reviews[count].name;
  jobs.innerHTML = reviews[count].job;
  info.innerHTML = reviews[count].text;
}
