// Small Markdown to HTML converter. Escapes HTML first, so user input cannot inject markup.
(function (root) {
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function inline(s) {
    s = esc(s);
    s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
    return s;
  }
  function render(md) {
    var lines = md.replace(/\r/g, '').split('\n'), out = [], i = 0, list = null;
    function closeList() { if (list) { out.push('</' + list + '>'); list = null; } }
    while (i < lines.length) {
      var l = lines[i], m;
      if (/^```/.test(l)) {
        closeList(); var code = []; i++;
        while (i < lines.length && !/^```/.test(lines[i])) code.push(lines[i++]);
        out.push('<pre><code>' + esc(code.join('\n')) + '</code></pre>'); i++; continue;
      }
      if ((m = /^(#{1,6})\s+(.*)$/.exec(l))) { closeList(); out.push('<h' + m[1].length + '>' + inline(m[2]) + '</h' + m[1].length + '>'); }
      else if ((m = /^\s*[-*]\s+(.*)$/.exec(l))) { if (list !== 'ul') { closeList(); out.push('<ul>'); list = 'ul'; } out.push('<li>' + inline(m[1]) + '</li>'); }
      else if ((m = /^\s*\d+\.\s+(.*)$/.exec(l))) { if (list !== 'ol') { closeList(); out.push('<ol>'); list = 'ol'; } out.push('<li>' + inline(m[1]) + '</li>'); }
      else if ((m = /^>\s?(.*)$/.exec(l))) { closeList(); out.push('<blockquote>' + inline(m[1]) + '</blockquote>'); }
      else if (/^---+$/.test(l.trim())) { closeList(); out.push('<hr>'); }
      else if (l.trim() === '') { closeList(); }
      else { closeList(); out.push('<p>' + inline(l) + '</p>'); }
      i++;
    }
    closeList();
    return out.join('\n');
  }
  if (typeof module !== 'undefined') module.exports = { render: render };
  root.MD = { render: render };
})(typeof window !== 'undefined' ? window : globalThis);
