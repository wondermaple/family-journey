'use client';
import {isJourneyLanguage,type JourneyLanguage} from '@/lib/language';

export default function LanguagePicker({value,change,label}:{value:JourneyLanguage,change:(language:JourneyLanguage)=>void,label:string}){
 return <select className="language language-select" aria-label={label} value={value} onChange={e=>{if(isJourneyLanguage(e.target.value))change(e.target.value);}}>
   <option value="en" lang="en">English</option>
   <option value="zh" lang="zh-Hant">繁體中文</option>
   <option value="zh-Hans" lang="zh-Hans">简体中文</option>
 </select>;
}
