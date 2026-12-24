const $=s=>document.querySelector(s);
const looks=[
['fusion','plan','Ochre Bloom','A geometric flower framed by flared ochre sleeves.'],
['ivory','fold','Ivory Fold','A rippled trim turns at the waist and follows the folds of the dress.'],
['olive','stitch','Olive Line','A small diamond repeats inside a fine green border.'],
['line','line','In Ink','A procession of figures runs down one side of a monochrome tunic.'],
['blue','lagoon','Blue Tie','A fine tie sits to one side of the turquoise neckline.']
];

const modal=$('dialog');
function detail(item){
 $('#title').textContent=item[2];
 $('aside p').textContent=item[3];
 $('.pair').innerHTML=item.slice(0,2).map((key,i)=>'<img alt="'+item[2]+'" class="'+(i&&key==='line'?'crop':'')+'" src="images/'+key+'.webp">').join('');
 modal.showModal();modal.scrollTop=0;
}
function render(){
 $('.grid').replaceChildren();
 looks.forEach(item=>{
 const button=document.createElement('button');
 button.innerHTML='<img alt="" loading="lazy" src="images/'+item[0]+'.webp"><span>'+item[2]+'<b>＋</b></span>';
 button.onclick=()=>detail(item);
 $('.grid').append(button);
 });
}
render();
$('#close').onclick=()=>modal.close();
const tabs=document.querySelectorAll('.tabs button');
tabs.forEach((tab,i)=>tab.onclick=()=>{
 tabs.forEach(t=>t.setAttribute('aria-pressed',String(t===tab)));
 const img=$('.work img');
 img.src='images/'+['plan','drawing','fusion'][i]+'.webp';
 img.alt=['Ochre dress sketch and repeat','Design sheet with four garments','Finished dress with flared sleeve'][i];
});
function reveal(){if(location.hash==='#sources') $('#sources details').open=true}
window.addEventListener('hashchange',reveal);reveal();

