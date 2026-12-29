// One-shot tiny synthetic GPU smoke test. Does NOT export or re-render an MV.
import {createServer} from 'vite';
import puppeteer from 'puppeteer-core';
import chromium, {inflate} from '@sparticuz/chromium';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url));
const repo=path.resolve(here,'../..');
const server=await createServer({configFile:false,root:path.join(here,'fixtures'),resolve:{alias:{'@tpl':path.join(repo,'通用模板/engine')}},server:{host:'0.0.0.0',port:0,allowedHosts:true,fs:{allow:[repo]}},logLevel:'error'});
let browser;
try {
  await server.listen();
  const libs=await inflate(path.join(repo,'node_modules/@sparticuz/chromium/bin/al2023.tar.br'));
  browser=await puppeteer.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:true,env:{...process.env,LD_LIBRARY_PATH:`${libs}/lib:${process.env.LD_LIBRARY_PATH??''}`}});
  const page=await browser.newPage();
  const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  await page.goto(`http://127.0.0.1:${server.httpServer.address().port}/expressive.html`);
  await page.waitForFunction('window.__expressiveQA !== undefined',{timeout:30000});
  const report=await page.evaluate(()=>window.__expressiveQA);
  if(errors.length)throw new Error(errors.join('\n'));
  console.log(JSON.stringify(report,null,2));
} finally {await browser?.close();await server.close();}
