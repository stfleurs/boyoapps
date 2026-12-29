'use strict';
const codeField=document.getElementById('code'), copyButton=document.getElementById('copy')
const status=document.getElementById('code-status'), language=document.getElementById('language')
function valid(code){
 if(!/^TPK1-[0-9]{9}$/.test(code))return false
 const digits=[...code.slice(5,13)].map(Number), limits=[3,3,4,1,1,1,3,2]
 return digits.every((d,i)=>d<=limits[i])&&digits.reduce((sum,d,i)=>sum+d*(i+3),0)%10===Number(code[13])
}
function render(){
 const code=location.hash.slice(1).toUpperCase()
 const ok=valid(code)
 codeField.value=ok?code:''
 codeField.hidden=!ok;copyButton.hidden=!ok;copyButton.style.display=ok?'':'none';copyButton.disabled=!ok
 status.textContent=ok?status.dataset.ready:status.dataset.invalid
 language.href=language.dataset.path+(ok?'#'+code:'')
}
copyButton.addEventListener('click',async()=>{
 if(!valid(codeField.value))return
 codeField.focus();codeField.select()
 try{await navigator.clipboard.writeText(codeField.value);status.textContent=status.dataset.copied}
 catch{status.textContent=status.dataset.manual}
})
window.addEventListener('hashchange',render)
render()
