const looks=[
 ['rose',null,'Rose Fold','A side tie draws a bright pink tunic over a long, loose skirt.'],
 ['cape',null,'Story Cloth','A border of small scenes follows the angled hem of a cream cape.'],
 ['ivory','fold','Ivory Fold','A rippled trim turns at the waist and follows the folds of the dress.'],
 ['olive','stitch','Olive Line','A small diamond repeats inside a fine green border.'],
 ['blue','lagoon','Blue Tie','A fine tie sits to one side of the turquoise neckline.']
];
const $=s=>document.querySelector(s);
const modal=$('dialog');
function frame(img,key){
 if(key!=='cape') return img;
 const frame=document.createElement('div');
 frame.className='cape';
 frame.append(img);
 return frame;
}
function detail([key,extra,name,caption]){
 $('#title').textContent=name;
 $('aside p').textContent=caption;
 const images=[key,extra].filter(Boolean).map((src,i)=>{
  const img=new Image();
  img.src='images/'+src+'.webp';
  img.alt=i?caption:name;
  return frame(img,src);
 });
 $('.pair').replaceChildren(...images);
 modal.showModal();
 modal.scrollTop=0;
}
for(const item of looks){
 const button=document.createElement('button');
 button.innerHTML='<img alt="" loading="lazy" src="images/'+item[0]+'.webp"><span>'+item[2]+'<b aria-hidden="true">＋</b></span>';
 if(item[0]==='cape') button.prepend(frame(button.firstElementChild,item[0]));
 button.onclick=()=>detail(item);
 $('.grid').append(button);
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
bindViews('#looks',i=>{
 $('#collection').hidden=i!==0;
 $('#gamcha').hidden=i!==1;
});

// Reveal the lookbook panel before scrolling to it, including on direct links.
function openGamcha(){
 if(location.hash!=='#gamcha') return;
 $('#looks [aria-controls="gamcha"]').click();
 $('#looks').scrollIntoView();
}
$('#gamcha-story a').addEventListener('click', e=>{
 if(location.hash==='#gamcha'){
  e.preventDefault();
  openGamcha();
 }
});
window.addEventListener('hashchange',openGamcha);
openGamcha();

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
