import TurndownService from 'turndown';

const markdown = new TurndownService({headingStyle:'atx',bulletListMarker:'-',codeBlockStyle:'fenced',emDelimiter:'*'});
// CommonMark has no underline syntax. Inline HTML preserves it in compatible readers.
markdown.keep(['u']);
markdown.addRule('strikethrough',{filter:['s','del'],replacement:content=>`~~${content}~~`});

export function toMarkdown(html){
 return markdown.turndown(html).trim()+'\n';
}

export function exportFilename(title,extension){
 const name=title.replace(/[<>:"/\\|?*\u0000-\u001f]/g,'-').replace(/[. ]+$/,'').trim().slice(0,120)||'Untitled document';
 return name+'.'+extension;
}

export function downloadDocument(editor,title,format){
 const isMarkdown=format==='md';
 const blob=new Blob([isMarkdown?toMarkdown(editor.getHTML()):editor.getText()],{type:isMarkdown?'text/markdown;charset=utf-8':'text/plain;charset=utf-8'});
 const url=URL.createObjectURL(blob),link=document.createElement('a');
 link.href=url;link.download=exportFilename(title,isMarkdown?'md':'txt');
 document.body.appendChild(link);link.click();link.remove();
 setTimeout(()=>URL.revokeObjectURL(url),1000);
}
