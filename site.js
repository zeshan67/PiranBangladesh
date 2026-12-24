const $=s=>document.querySelector(s);
const modal=$('dialog');
for(const button of document.querySelectorAll('.look')){
 button.onclick=()=>{
  const image=button.querySelector('img');
  $('#title').textContent=button.querySelector('span').textContent;
  $('aside p').textContent=image.alt;
  const main=button.firstElementChild.cloneNode(true);
  const pair=$('.pair');
  pair.replaceChildren(main);
  if(button.dataset.extra){
   const detail=new Image();
   detail.src='images/'+button.dataset.extra+'.webp';
   detail.alt='Detail of '+$('#title').textContent;
   pair.append(detail);
  }
  modal.showModal();
  modal.scrollTop=0;
 };
}
$('#close').onclick=()=>modal.close();
function bindViews(selector, select){
 const buttons=[...document.querySelectorAll(selector+' .tabs button')];
 buttons.forEach((button,index)=>button.onclick=()=>{
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  select(index);
 });
}
bindViews('#studio',i=>{
 const img=$('.work img');
 img.src='images/'+['plan','drawing','wings'][i]+'.webp';
 img.alt=['Ochre dress sketch and repeat','Design sheet with four garments','White winged sleeves with the angular design from the top left of the sheet'][i];
});
const workshop=$('#sudin img');
const workshopAlt=workshop.alt;
bindViews('#sudin',i=>{
 workshop.src=i?'images/applique.webp':'images/beraid.webp';
 workshop.alt=i?'Two children wearing appliqué next to a red dress with a stitched figure in a green skirt.':workshopAlt;
});
const periods=[...document.querySelectorAll('.years button')];
const sketches=[...document.querySelectorAll('#sketches figure')];
function selectPeriod(index){
 periods.forEach((button,i)=>{
  button.setAttribute('aria-pressed',String(i===index));
  sketches[i].hidden=i!==index;
 });
}
periods.forEach((button,index)=>{
 button.onclick=()=>selectPeriod(index);
 button.onkeydown=event=>{
  if(!['ArrowLeft','ArrowRight'].includes(event.key))return;
  event.preventDefault();
  const next=(index+(event.key==='ArrowRight'?1:-1)+periods.length)%periods.length;
  periods[next].focus();
  selectPeriod(next);
 };
});
