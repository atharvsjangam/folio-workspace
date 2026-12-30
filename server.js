import express from 'express';
import {mkdirSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createStore,users} from './store.js';
const root=path.dirname(fileURLToPath(import.meta.url));
mkdirSync(process.env.DATA_DIR||path.join(root,'data'),{recursive:true});
const store=createStore(path.join(process.env.DATA_DIR||path.join(root,'data'),'folio.sqlite'));
if(!store.list('atharv').length){const d=store.create('atharv','A little room for big ideas','<h1>A little room for big ideas.</h1><p>Welcome to Folio — your team’s quiet corner to think, write, and move things forward.</p><h2>Start with a spark</h2><p>Every great project starts with a few words. Make this space your own: add a heading, jot down a list, or bring in a draft you’ve already started.</p><ul><li>Create something worth sharing</li><li>Invite a teammate with the Share button</li><li>Switch demo accounts to see their workspace</li></ul><blockquote>Good work starts with a shared understanding.</blockquote><p>Your changes save automatically. Take a breath. You’re in good company.</p>');store.share(d.id,'atharv','maya');store.create('atharv','Monday, a fresh perspective','<h1>Monday, a fresh perspective</h1><p>A place for the ideas we don’t want to lose.</p>');const shared=store.create('maya','Team working agreement','<h1>How we work together</h1><p>Be thoughtful. Share early. Leave room for curiosity.</p>');store.share(shared.id,'maya','atharv');}
const app=express();app.use(express.json({limit:'2mb'}));app.get('/api/users',(req,res)=>res.json(users));
app.use('/api',(req,res,next)=>{const user=req.header('x-demo-user');if(!users.some(u=>u.id===user))return res.status(401).json({error:'Select a demo account.'});req.user=user;next()});
app.get('/api/documents',(req,res)=>res.json(store.list(req.user)));
app.post('/api/documents',(req,res)=>{const {title,content}=req.body;if(title!==undefined&&(typeof title!=='string'||!title.trim()||title.length>160))return res.status(400).json({error:'Title must be 1–160 characters.'});if(content!==undefined&&(typeof content!=='string'||content.length>1000000))return res.status(400).json({error:'Content must be under 1 MB.'});res.status(201).json(store.create(req.user,title,content))});
app.get('/api/documents/:id',(req,res)=>{if(!store.access(req.params.id,req.user))return res.status(404).json({error:'Document not found'});res.json({...store.get(req.params.id),shares:store.shares(req.params.id)})});
app.put('/api/documents/:id',(req,res)=>res.json(store.update(req.params.id,req.user,req.body)));
app.post('/api/documents/:id/shares',(req,res)=>{store.share(req.params.id,req.user,req.body.user,req.body.remove);res.json({shares:store.shares(req.params.id)})});
app.use(express.static(path.join(root,'dist')));app.get('/{*path}',(req,res)=>res.sendFile(path.join(root,'dist','index.html')));
app.use((err,req,res,next)=>res.status(err.status||500).json({error:err.status?err.message:'Unable to complete the request. Please try again.'}));
app.listen(process.env.PORT||3000,'0.0.0.0',()=>console.log('Folio running on http://localhost:'+(process.env.PORT||3000)));
