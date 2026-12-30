const $=q=>document.querySelector(q)
import {pack} from './model.mjs'
const palette=['#b83c29','#264d4f','#235274','#e8bb59','#657652','#632f4c']
function run(){
  const width=Number($('#width').value)
  $('#length').textContent=width+' mm'
  try{
    const {shelves,spare}=pack($('#stack').value,width)
    $('#error').textContent=''
    $('#plan').hidden=false
    $('#count').textContent=shelves.length+(shelves.length===1?' shelf':' shelves')
    $('#unused').textContent=spare+' mm free'
    $('#case').innerHTML=shelves.map(s=>'<div class="shelf">'+s.items.map(({id,w})=>'<i title="Book '+id+' · '+w+' mm" style="width:'+100*w/width+'%;height:'+(65+(id*23)%39)+'px;background:'+palette[id%6]+';color:'+(id%6===3?'#311':'white')+'">'+id+'</i>').join('')+'</div><div class="space">'+s.left+' mm free</div>').join('')
  }catch(e){$('#error').textContent=e.message;$('#plan').hidden=true}
}
$('#reset').onclick=()=>{for(const el of [$('#width'),$('#stack')])el.value=el.defaultValue;run()}
$('#width').oninput=$('#group').onclick=run
$('#stack').oninput=run
run()
