'use strict';
const el=id=>document.getElementById(id);
const stages=['New','Quote','Negotiation','Closed'];
const pages={home:['▦','Overview'],people:['◎','Customers'],deals:['◇','Deals']};
const people=[
 ['Noha Adel','Horizon Tech','noha@example.com'],['Omar Samy','Madar Development','omar@example.com'],['Mariam Khaled','Point Studio','mariam@example.com'],['Youssef Mahmoud','Riwaq Furniture','youssef@example.com'],['Laila Ahmed','Manara Education','layla@example.com']
].map(([name,company,email],i)=>({id:'p'+i,name,company,email}));
const deals=[
 ['Annual renewal',0,48000,3,0],['Sales platform development',1,92000,2,0],['CRM package',2,28600,1,0],['Maadi branch setup',3,35000,0,0],['Sales team subscription',4,57000,3,1],['Team training',0,41000,3,2],['Phase one delivery',1,63000,3,3],['Sales channel integration',2,33000,3,4],['System setup',3,27000,3,5]
].map(([name,p,value,stage,offset],i)=>{const date=new Date();date.setDate(1);date.setMonth(date.getMonth()-offset);return {id:'d'+i,name,person:'p'+p,value,stage,date:date.toISOString().slice(0,10)}});
const key='sila-crm-v1';
let data={people,deals};
try{const saved=JSON.parse(localStorage.getItem(key));if(saved?.people&&saved?.deals)data=saved}catch{}
let page='home',edit=null,timer;
const num=n=>new Intl.NumberFormat('en-US').format(n);
const money=n=>num(n)+' EGP.';
const esc=(s='')=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const person=id=>data.people.find(p=>p.id===id);
const stage=d=>'<span class="pill" data-stage="'+d.stage+'">'+stages[d.stage]+'</span>';
const editButton=(type,id)=>'<button class="plain" data-edit="'+type+'" data-id="'+id+'">Edit</button>';
const matches=(...terms)=>terms.some(t=>String(t??'').toLowerCase().includes(el('search').value.trim().toLowerCase()));
function table(type,rows){
 if(!rows.length)return '<div class="empty">No results</div>';
 const isPeople=type==='people';
 const headers=isPeople?['Name','Company','Email','']:['Deal','Customer','Amount','Stage',''];
 return '<div class="tablewrap"><table><thead><tr>'+headers.map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+(
 isPeople?'<td><div class="person"><span class="avatar">'+esc(r.name[0])+'</span><strong>'+esc(r.name)+'</strong></div></td><td>'+esc(r.company||'—')+'</td><td><bdi>'+esc(r.email||'—')+'</bdi></td>':
 '<td><strong>'+esc(r.name)+'</strong></td><td>'+esc(person(r.person)?.name||'—')+'</td><td>'+money(r.value)+'</td><td>'+stage(r)+'</td>'
 )+'<td>'+editButton(type,r.id)+'</td></tr>').join('')+'</tbody></table></div>';
}
function overview(){
 const all=data.deals, won=all.filter(d=>d.stage===3), active=all.filter(d=>d.stage!==3);
 const sum=rows=>rows.reduce((a,d)=>a+d.value,0);
 const cards=[['◎','Total customers',num(data.people.length),'Saved contacts'],['◇','Open deals',num(active.length),'Active opportunities'],['◈','Open deal value',money(sum(active)),'Current pipeline'],['✓','Closed sales',money(sum(won)),num(won.length)+' Closed deals']];
 const months=Array.from({length:6},(_,i)=>{const date=new Date();date.setDate(1);date.setMonth(date.getMonth()+i-5);return {label:date.toLocaleDateString('en-US',{month:'short'}),value:sum(won.filter(d=>d.date.startsWith(date.toISOString().slice(0,7))))}});
 const top=Math.max(1,...months.map(m=>m.value));
 return '<div class="stats">'+cards.map(([icon,label,value,note])=>'<article class="card"><div class="cardtop">'+label+'<span class="icon" aria-hidden="true">'+icon+'</span></div><strong class="value">'+value+'</strong><small>'+note+'</small></article>').join('')+'</div><div class="panels"><section class="panel"><h2>Monthly sales</h2><p>Closed deal value over the last six months</p><div class="chart">'+months.map(m=>'<div class="bar" role="img" aria-label="'+m.label+', '+money(m.value)+'" title="'+money(m.value)+'" style="height:'+m.value/top*98+'%"></div>').join('')+'</div><div class="ticks">'+months.map(m=>'<span>'+m.label+'</span>').join('')+'</div></section><section class="panel"><h2>Deal stages</h2><p>Deals by stage</p>'+stages.map((s,i)=>{const count=all.filter(d=>d.stage===i).length;return '<div class="meter"><div><span>'+s+'</span><strong>'+num(count)+'</strong></div><div class="track"><div class="fill" style="width:'+100*count/Math.max(all.length,1)+'%"></div></div></div>'}).join('')+'</section></div><section class="panel"><div class="sectionhead"><h2>Latest deals</h2><button class="secondary" data-page="deals">All deals</button></div>'+table('deals',all.slice(0,5))+'</section>';
}
function render(){
 el('nav').innerHTML=Object.entries(pages).map(([id,[icon,label]])=>'<button data-page="'+id+'" class="'+(id===page?'active':'')+'" '+(id===page?'aria-current="page"':'')+'><b aria-hidden="true">'+icon+'</b>'+label+'</button>').join('');
 el('crumb').textContent=pages[page][1];
 const p=data.people.filter(r=>matches(r.name,r.company,r.email)),d=data.deals.filter(r=>matches(r.name,person(r.person)?.name,stages[r.stage]));
 const searching=!!el('search').value.trim();
 const type=page==='people'?'people':'deals';
 const descriptions={home:'Track customers, deals and sales in one place.',people:'Contact details and companies.',deals:'Track opportunities and update each deal stage.'};
 el('main').innerHTML='<div class="hero"><div><h1>'+pages[page][1]+'</h1><p>'+descriptions[page]+'</p></div><button class="primary" data-edit="'+type+'">＋ '+(type==='people'?'New customer':'New deal')+'</button></div>'+
 (page==='home'?(searching?'<section class="panel"><h2>Customers</h2>'+table('people',p)+'<h2>Deals</h2>'+table('deals',d)+'</section>':overview()):'<section class="panel">'+table(type,type==='people'?p:d)+'</section>');
}
function field(label,control){return '<label class="field">'+label+control+'</label>'}
function openEditor(type,id){
 const row=data[type].find(item=>item.id===id)??{};
 const input=(name,value,attrs='')=>'<input name="'+name+'" value="'+esc(value??'')+'" '+attrs+'>';
 edit={type,id};
 el('formtitle').textContent=(id?'Edit ':'Add ')+(type==='people'?'Customer':'Deal');
 el('fields').innerHTML=field('Name',input('name',row.name,'required maxlength="120"'))+(type==='people'?
 field('Company',input('company',row.company,'maxlength="120"'))+field('Email',input('email',row.email,'type="email" dir="ltr"')):
 field('Customer','<select name="person"><option value="">Select a customer</option>'+data.people.map(p=>'<option value="'+p.id+'" '+(row.person===p.id?'selected':'')+'>'+esc(p.name)+'</option>').join('')+'</select>')+
 field('Value in EGP',input('value',row.value,'required type="number" min="0" max="1000000000000" step="0.01"'))+
 field('Stage','<select name="stage">'+stages.map((s,i)=>'<option value="'+i+'" '+(row.stage===i?'selected':'')+'>'+s+'</option>').join('')+'</select>')+
 field('Deal date',input('date',row.date??new Date().toISOString().slice(0,10),'required type="date"')));
 el('delete').hidden=!id;
 el('dialog').showModal();
}
function notify(message){clearTimeout(timer);el('toast').textContent=message;timer=setTimeout(()=>el('toast').textContent='',2600)}
function save(next,message){
 try{localStorage.setItem(key,JSON.stringify(next))}catch{notify('Browser storage is unavailable');return}
 data=next;el('dialog').close();render();notify(message);
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('button');if(!btn)return;
 if(btn.dataset.page){page=btn.dataset.page;el('search').value='';render()}
 if(btn.dataset.edit)openEditor(btn.dataset.edit,btn.dataset.id);
});
el('search').addEventListener('input',render);
el('close').onclick=()=>el('dialog').close();
el('form').onsubmit=e=>{
 e.preventDefault();
 const {type,id}=edit, values=Object.fromEntries(new FormData(e.target));
 values.name=values.name.trim();
 if(!values.name){notify('Enter a name first');return}
 if(type==='deals'){values.stage=Number(values.stage);values.value=Number(values.value)}
 const row={...values,id:id??crypto.randomUUID()};
 save({...data,[type]:id?data[type].map(r=>r.id===id?row:r):[row,...data[type]]},'Saved');
};
el('delete').onclick=()=>{
 const {type,id}=edit;
 if(!id||!confirm(type==='people'?'Delete this customer? Linked deals will be retained.':'Delete this deal?'))return;
 const next={...data,[type]:data[type].filter(r=>r.id!==id)};
 if(type==='people')next.deals=data.deals.map(r=>r.person===id?{...r,person:''}:r);
 save(next,'Deleted');
};
render();
