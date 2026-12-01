import assert from 'node:assert/strict';
import { createServer } from 'vite';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AxiosError } from 'axios';
const vite = await createServer({ server: {middlewareMode: true}, appType:'custom' });
try {
 const {DoctorDetailPage} = await vite.ssrLoadModule('/src/pages/doctors/detail.tsx');
 const {ServiceDetailPage} = await vite.ssrLoadModule('/src/pages/service/detail.tsx');
 const {LanguageProvider} = await vite.ssrLoadModule('/src/context/LanguageContext.tsx');
 const {SettingsContext} = await vite.ssrLoadModule('/src/context/settings-context.ts');
 const {normalizeApi} = await vite.ssrLoadModule('/src/api/normalize.ts');
 const doctor = normalizeApi((await (await fetch('https://olamklinika.uz/api/doctors')).json()).data[0]);
 doctor.photoUrl = '';
 let checks=0;
 for (const [kind,Component,data] of [['doctor',DoctorDetailPage,doctor],['service',ServiceDetailPage,{id:'test',name:'Test service',slug:'test'}],['service',ServiceDetailPage,{id:'mri-test',name:'МРТ',nameUz:'MRT',slug:'test',badgeTag:'МРТ и МСКТ'}]]) {
  for (const lang of ['ru','uz']) {
   for (const scenario of ['loading','network',500,503,404,410,'success','cached-error']) {
    const client = new QueryClient({defaultOptions:{queries:{retry:false,retryOnMount:false,gcTime:Infinity,staleTime:Infinity}}});
    const key=[kind,'test'];
    if(scenario==='success'||scenario==='cached-error')client.setQueryData(key,data);
    if(scenario!=='loading'&&scenario!=='success') {
     const err = new AxiosError('Test failure',undefined,undefined,undefined,typeof scenario==='number'?{status:scenario}:undefined);
     try {await client.fetchQuery({queryKey:key,queryFn:async()=>{throw err},staleTime:0});}catch{}
    }
    const url=`/${kind==='doctor'?'doctors':'services'}/test${lang==='uz'?'?lang=uz':''}`;
    const tree=React.createElement(QueryClientProvider,{client},React.createElement(SettingsContext.Provider,{value:{settings:{},isLoading:false,getSetting:(_k,f)=>f}},React.createElement(MemoryRouter,{initialEntries:[url]},React.createElement(LanguageProvider,null,React.createElement(Routes,null,React.createElement(Route,{path:'/:kind/:slug',element:React.createElement(Component)}))))));
    const html=renderToStaticMarkup(tree);
    const robots=[...html.matchAll(/<meta name="robots" content="([^"]+)"/g)].map(m=>m[1]);
    assert.equal(robots.length,1,`${kind}/${lang}/${scenario}: exactly one robots tag`);
    assert.equal(robots[0].includes('noindex'),scenario===404||scenario===410,`${kind}/${lang}/${scenario}: robots policy`);
    assert.ok(html.includes(`rel="canonical" href="https://olamklinika.uz${url}"`),`${kind}/${lang}/${scenario}: self canonical`);
    if(scenario!==404&&scenario!==410) { assert.ok(html.includes('hrefLang="ru"')); assert.ok(html.includes('hrefLang="uz"')); }
    if(data.id==='mri-test'&&(scenario==='success'||scenario==='cached-error')) { assert.ok(html.includes(lang==='ru'?'живой очереди':'jonli navbat')); assert.ok(!html.includes(lang==='ru'?'Записаться':'Yozilish')); assert.ok(!html.includes(lang==='ru'?'Запишитесь на прием':'Qabulga yoziling')); }
    client.clear(); checks++;
   }
  }
 }
 console.log(`${checks} rendering regression checks passed (doctors/services, RU/UZ, loading, network/5xx, missing/removed, success and cached data).`);
} finally {await vite.close()}



