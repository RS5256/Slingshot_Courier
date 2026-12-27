// Copies the files the game needs into www/, which Capacitor puts inside the app.
const fs=require('fs'), path=require('path');
const root=path.join(__dirname,'..'), out=path.join(root,'www');
fs.rmSync(out,{recursive:true,force:true});
fs.mkdirSync(out);
for(const f of ['index.html','privacy.html','fonts']) fs.cpSync(path.join(root,f),path.join(out,f),{recursive:true});
