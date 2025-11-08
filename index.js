let images=["images/screenshot (495).png","images/screenshot (498).png"];
let index=0;
document.getElementById("next").addEventListener("click",function(){
  index=(index+1)%images.length;
  document.getElementById("carousel").src=images[index];
});
document.getElementById("prev").addEventListener("click",function(){
  index=(index - 1+images.length)%images.length;
  document.getElementById("carousel").src=images[index];
});
//venue
let imageses=["images/screenshot (499).png","images/screenshot (498).png"];
let indexes=0;
document.getElementById("nexts").addEventListener("click",function(){
  index=(indexes+1)%imageses.length;
  document.getElementById("carousels").src=imageses[indexes];
});
document.getElementById("previous").addEventListener("click",function(){
  index=(indexes - 1+imageses.length)%imageses.length;
  document.getElementById("carousels").src=imageses[indexes];
});





  
