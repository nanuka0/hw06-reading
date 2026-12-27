//reading.js - a week of reading
let sum = 0;
let bigDays = 0;

for (let day = 1; day <= 7; day++) {
  const pages = 10 + day;
  if (day === 4) {
    continue; }  
  if (pages > 13) {
    bigDays ++;
  }
  // console.log("bigDays:", bigDays); 
  sum += pages 
 // console.log("sum:", sum); 
  const average = sum / 7;
  //console.log("average:", average);
  console.log(`დღე ${day}: წაკითხულია ${pages} გვერდი, ჯამი: ${sum}`);
}
 console.log (`ჯამი: ${sum}, საშუალო: ${sum / 7},`) 
  //200 გვერდიანი წიგნისთვის
  const totalPages = 200; 
  let pagesPerDay = 15; 
  let pages = 0; 
  let days = 0 ; 
  while ( pages < totalPages ) { 
    pages += pagesPerDay 
    days++
if ( pages >= totalPages) { 
    pages = totalPages; 
} 
console.log(`დღე ${days}: წაკითხულია ${pages} გვერდი`)
console.log(`შედეგი : ${totalPages} გვერდიანი წიგნის წაკითხულია ${days} დღეში `) 
} 
  