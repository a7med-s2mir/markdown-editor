(function(){
var K='md-demo-v1',src=document.getElementById('src'),out=document.getElementById('out'),st=document.getElementById('stats');
var DEF='# Markdown editor\n\nWrite on the left, see the result on the right.\n\n## Features\n\n- **Bold**, *italic* and `inline code`\n- Lists and [links](https://github.com/a7med-s2mir)\n- Code blocks\n\n```\nconst hello = "world";\n```\n\n> Your text is saved in this browser.\n';
src.value=localStorage.getItem(K)||DEF;
function up(){out.innerHTML=MD.render(src.value);localStorage.setItem(K,src.value);var w=(src.value.trim().match(/\S+/g)||[]).length;st.textContent=w+' words, '+src.value.length+' chars'}
src.oninput=up;
document.getElementById('cl').onclick=function(){src.value='';up()};
document.getElementById('dl').onclick=function(){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([src.value],{type:'text/markdown'}));a.download='note.md';a.click()};
up()})();
