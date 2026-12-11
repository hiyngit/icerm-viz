from pathlib import Path
import re
root=Path(__file__).resolve().parents[1]
seen=set(); chunks=[]
def visit(name):
    if name in seen:return
    seen.add(name)
    source=(root/'js'/name).read_text()
    def imp(m):
        visit(m[2]);return 'const {'+m[1]+'}=modules['+repr(m[2])+'];'
    source=re.sub(r"import\s*\{([^}]+)\}\s*from\s*['\"]\./([^'\"]+)['\"];?",imp,source)
    exports=re.findall(r'export\s+(?:function\s*\*?\s*|const\s+|let\s+|class\s+)(\w+)',source)
    source=re.sub(r'\bexport\s+','',source)
    chunks.append('modules['+repr(name)+']=(()=>{\n'+source+'\nreturn {'+','.join(exports)+'};\n})();')
visit('app.js')
html=(root/'index.html').read_text().replace('<link rel="stylesheet" href="css/styles.css">','<style>'+ (root/'css/styles.css').read_text()+'</style>').replace('<script type="module" src="js/app.js"></script>','<script>\nconst modules={};\n'+'\n'.join(chunks)+'\n</script>')
(root/'standalone.html').write_text(html)
