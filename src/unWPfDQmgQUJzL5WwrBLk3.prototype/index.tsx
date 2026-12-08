import React,{useState} from 'react';
import F0 from '../2SZXuzKgbTpxQfyGRkTynx.frame';
import F1 from '../5QxVQey8gyjaEX95ULarNw.frame';
import F2 from '../nV9qSPzjeJb8DbX5xPFEnn.frame';
import F3 from '../1MKJdvUmrxJMTPmosgmz1z.frame';
import F4 from '../fXhmtoct8ZTcwJPQXNup48.frame';
import F5 from '../3pV8wyLXqHbAeF2TByAb2r.frame';
import F6 from '../wYDkoesaqNkte6LpuHuwsA.frame';
import F7 from '../vPpdzZcMg8QhNVuCbhRdAb.frame';
import F8 from '../1FrtEd9ACeMnAVf2pXgaBp.frame';
import F9 from '../tgDef2rXEjuieWaN3n7fAD.frame';
import F10 from '../hBpsUW5NVGNrh8YVmFX993.frame';
export const viewport='web';const ids=["2SZXuzKgbTpxQfyGRkTynx","5QxVQey8gyjaEX95ULarNw","nV9qSPzjeJb8DbX5xPFEnn","1MKJdvUmrxJMTPmosgmz1z","fXhmtoct8ZTcwJPQXNup48","3pV8wyLXqHbAeF2TByAb2r","wYDkoesaqNkte6LpuHuwsA","vPpdzZcMg8QhNVuCbhRdAb","1FrtEd9ACeMnAVf2pXgaBp","tgDef2rXEjuieWaN3n7fAD","hBpsUW5NVGNrh8YVmFX993"];const names=["Login","P2M Dashboard","SQRC","DQRC","RTP Request","RTP Later Bulk Import","RTP Later Transactions","P2M Transactions","Sub-Users","User Profile","Handler Management"];const frames=[F0,F1,F2,F3,F4,F5,F6,F7,F8,F9,F10];export default function MerchantPortal({start}:{start?:string}){const [index,setIndex]=useState(Math.max(0,ids.indexOf(start||'')));const Frame=frames[index];return <Frame onNavigate={p=>setIndex(Math.max(0,names.indexOf(p)))}/>}