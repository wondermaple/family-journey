import {useEffect,useState} from 'react';
import {Converter} from 'opencc-js/t2cn';

export type JourneyLanguage = 'en' | 'zh' | 'zh-Hans';
const key = 'journey-language';
const simplify = Converter({from:'hk',to:'cn'});
const uiTerms: Record<string,string> = {
 '願望清單':'心愿清单','心願清單':'心愿清单','編輯登入':'登录编辑',
 '電郵':'电子邮件','帳戶':'账户','酒店':'酒店',
 '載入':'加载','儲存':'保存','連結':'链接','重新載入':'重新加载',
 '自駕遊':'自驾游','暫定':'待定','全日':'全天','訂位':'预订座位',
};
const uiTermsPattern = new RegExp(Object.keys(uiTerms).sort((a,b)=>b.length-a.length).join('|'),'g');
export const toSimplified = (value:string) => simplify(value.replace(uiTermsPattern,term=>uiTerms[term]));
export const isJourneyLanguage = (value:unknown):value is JourneyLanguage => value==='en'||value==='zh'||value==='zh-Hans';
export const htmlLanguage = (language:JourneyLanguage) => language==='zh'?'zh-Hant':language;
export const journeyLocale = (language:JourneyLanguage|boolean) =>
  language==='zh-Hans'?'zh-CN':language==='zh'||language===true?'zh-HK':'en-GB';

export function useJourneyLanguage(){
 const [language,setLanguage]=useState<JourneyLanguage>('en');
 const [ready,setReady]=useState(false);
 useEffect(()=>{
   try{const saved=localStorage.getItem(key); if(isJourneyLanguage(saved))setLanguage(saved);}
   catch{/* Private-window storage may be disabled. */}
   setReady(true);
 },[]);
 useEffect(()=>{
   if(!ready)return;
   document.documentElement.lang=htmlLanguage(language);
   document.title=language==='zh-Hans'?'团圆同行 · Our Family Journey':'團圓同行 · Our Family Journey';
   try{localStorage.setItem(key,language);}catch{/* The current page still supports switching. */}
 },[language,ready]);
 const simplified=language==='zh-Hans';
 const zh=language!=='en';
 const cn=(value:string)=>simplified?toSimplified(value):value;
 const t=(english:string,traditional:string,simplifiedText?:string)=>simplified?(simplifiedText??toSimplified(traditional)):zh?traditional:english;
 const onlyHans=(original:string,translation:string)=>simplified?translation:original;
 return {language,setLanguage,simplified,zh,cn,t,onlyHans};
}
