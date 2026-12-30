export function pack(text,width){
  const raw=text.trim().split(/[,\s]+/);
  if(!Number.isInteger(width)||width<1||raw.length>16||raw.some(v=>!/^\d+$/.test(v)||+v<1||+v>width))throw Error('Use 1–16 whole widths between 1 and '+width+' mm.');
  const books=raw.map((w,i)=>({w:+w,id:i+1})).sort((a,b)=>b.w-a.w);
  const sum=books.reduce((s,b)=>s+b.w,0);
  for(let n=Math.ceil(sum/width);n<=books.length;n++){
    const shelves=Array.from({length:n},()=>({left:width,items:[]}));
    const dead=new Set();
    function add(index){
      if(index===books.length)return true;
      const key=index+'|'+shelves.map(s=>s.left).sort((a,b)=>a-b).join(',');
      if(dead.has(key))return false;
      const book=books[index],seen=new Set();
      for(const shelf of shelves){
        if(shelf.left<book.w||seen.has(shelf.left))continue;
        seen.add(shelf.left);
        shelf.left-=book.w;shelf.items.push(book);
        if(add(index+1))return true;
        shelf.items.pop();shelf.left+=book.w;
      }
      dead.add(key);return false;
    }
    if(add(0))return {shelves,spare:n*width-sum};
  }
}
