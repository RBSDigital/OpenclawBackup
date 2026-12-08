const ExcelJS = require('exceljs');
const fs = require('fs');

const out = '/home/vin/.openclaw/workspaces/manager-bot/GCSE_Revision_Timetable_2026-27.xlsx';
const wb = new ExcelJS.Workbook();
wb.creator = 'OpenClaw';
wb.properties.title = 'GCSE Revision Timetable 2026–2027';
wb.properties.subject = 'Balanced and optimised revision programme';
wb.properties.keywords = 'GCSE, revision, timetable, exams, spaced repetition';

const colours = {
  navy:'17365D', blue:'D9EAF7', paleBlue:'EAF3F8', green:'E2F0D9', amber:'FFF2CC', red:'FCE4D6', purple:'E4DFEC', grey:'F2F2F2', white:'FFFFFF', dark:'1F1F1F'
};
const subjects = [
  ['History','AQA','9','C4D79B'], ['French','AQA','8','B7DEE8'], ['Religious Studies','AQA','8','D9EAD3'],
  ['Business','Edexcel','9','FCE4D6'], ['Science','AQA Trilogy','8/9','FFF2CC'], ['Mathematics','Edexcel IGCSE','7','D9E1F2'],
  ['English Literature','CIE IGCSE','7','E4DFEC'], ['English Language','AQA','7','F4CCCC']
];
const exams = [
  ['2027-05-11','Biology Paper 1','Biology','AQA','AM'], ['2027-05-12','Literature Paper 1','English Literature','CIE IGCSE','AM'], ['2027-05-12','Business Paper 1','Business','Edexcel','PM'],
  ['2027-05-13','Religious Studies Paper 1','Religious Studies','AQA','AM'], ['2027-05-14','Mathematics Paper 1','Mathematics','Edexcel IGCSE','AM'],
  ['2027-05-17','Chemistry Paper 1','Chemistry','AQA','AM'], ['2027-05-17','Business Paper 2','Business','Edexcel','AM clash'],
  ['2027-05-19','Literature Paper 2/3/4','English Literature','CIE IGCSE','AM'], ['2027-05-20','History Paper 1','History','AQA','AM'],
  ['2027-05-21','Religious Studies Paper 2','Religious Studies','AQA','AM'], ['2027-05-24','English Language Paper 1','English Language','AQA','AM'],
  ['2027-05-25','Physics Paper 1','Physics','AQA','AM'], ['2027-05-26','French Listening & Reading','French','AQA','AM'],
  ['2027-05-27','Mathematics Paper 2','Mathematics','Edexcel IGCSE','AM'], ['2027-05-28','History Paper 2','History','AQA','AM'],
  ['2027-06-08','English Language Paper 2','English Language','AQA','AM'], ['2027-06-08','French Writing','French','AQA','PM'],
  ['2027-06-10','Biology Paper 2','Biology','AQA','AM'], ['2027-06-15','Chemistry Paper 2','Chemistry','AQA','AM'], ['2027-06-18','Physics Paper 2','Physics','AQA','AM']
];
const subjectColours = Object.fromEntries(subjects.map(x=>[x[0],x[3]]));
const baseSubjects = ['Mathematics','English Literature','English Language','French','Science','History','Religious Studies','Business'];
const priority = {Mathematics:1.35,'English Literature':1.25,'English Language':1.25,French:1.2,Science:1.15,History:1.0,'Religious Studies':1.0,Business:0.95};
function d(s){return new Date(s+'T00:00:00Z');}
function iso(dt){return dt.toISOString().slice(0,10);}
function addDays(dt,n){let x=new Date(dt);x.setUTCDate(x.getUTCDate()+n);return x;}
function isHoliday(dt){const s=iso(dt); return (s>='2026-12-17'&&s<='2027-01-05')||(s>='2027-02-15'&&s<='2027-02-19')||(s>='2027-03-26'&&s<='2027-04-12')||(s>='2027-05-29'&&s<='2027-06-06');}
function isSchoolDay(dt){const day=dt.getUTCDay(); return day>=1&&day<=5 && !isHoliday(dt) && iso(dt)!=='2027-05-03';}
function phase(dt){const s=iso(dt); if(s<='2027-01-31') return 'Foundation: learn + retrieve'; if(s<='2027-02-14') return 'Foundation: consolidate'; if(s<='2027-04-11') return 'Coverage: complete content + papers'; if(s<='2027-05-10') return 'Exam readiness: targeted papers'; return 'Exam period: next-paper review';}
function nearestExamSubject(dt){
  const upcoming = exams.map(e=>({e, days:(d(e[0])-dt)/86400000})).filter(x=>x.days>=0).sort((a,b)=>a.days-b.days);
  if(!upcoming.length) return null;
  const near=upcoming.filter(x=>x.days<=7);
  return (near.length?near:upcoming.slice(0,2)).map(x=>x.e[2]==='Biology'||x.e[2]==='Chemistry'||x.e[2]==='Physics'?'Science':x.e[2]);
}
let cursor = d('2026-12-12'), end = d('2027-06-18');
let rotationIndex=0;
function pickSubject(dt, slot){
  const s=iso(dt), p=phase(dt), near=nearestExamSubject(dt)||[];
  if(p==='Exam period: next-paper review' && near.length) return near[Math.min(slot,near.length-1)];
  if(p==='Exam readiness: targeted papers' && near.length && slot===0) return near[0];
  const list=[...baseSubjects].sort((a,b)=>priority[b]-priority[a]);
  const chosen=list[(rotationIndex++ + slot*3) % list.length];
  return chosen;
}
const readme=wb.addWorksheet('Read Me');
readme.columns=[{width:24},{width:96}];
readme.addRow(['GCSE REVISION PROGRAMME 2026–27','Balanced, evidence-led plan for top-grade preparation']);
readme.mergeCells('A1:B1'); readme.getCell('A1').font={bold:true,size:18,color:{argb:'FFFFFFFF'}}; readme.getCell('A1').fill={type:'pattern',pattern:'solid',fgColor:{argb:'FF'+colours.navy}}; readme.getRow(1).height=34;
const notes=[
 ['Student profile','All higher papers; predicted grades: History 9, Business 9, Science 8/9, French 8, Religious Studies 8, Mathematics 7, English Literature 7, English Language 7.'],
 ['Start / end','Saturday 12 December 2026 through the final exam on Friday 18 June 2027. Content coverage is front-loaded; exam-period work is short, targeted review.'],
 ['Working principle','Little and often beats cramming. School days use roughly 90 minutes of focused work plus a short retrieval review; weekends use roughly 3–4 hours with proper breaks.'],
 ['Daily wellbeing','Protect sleep, meals, movement and downtime. If tired, shorten a session rather than borrowing from sleep. A missed session is recovered through the weekly buffer—not by doubling the next day.'],
 ['Techniques','Every week includes active recall/blurting, flashcards, spaced repetition, tutor-led correction where available, and timed past-paper practice. Mark papers the same day and log errors.'],
 ['Car flashcards','07:50–08:10 on school days only. Use audio or pre-made flashcards; do not use a phone while travelling unless safe and permitted.'],
 ['How to use','Filter the Master Timetable by date or subject. Complete sessions in order, record confidence (RAG) and use the Coverage & QA sheet to track gaps.'],
 ['Important checks','Confirm final exam-board routes, paper options, Science pathway, French speaking date and the 17 May Chemistry/Business clash with the exams officer.']
];
notes.forEach(r=>readme.addRow(r));
readme.getColumn(1).eachCell(c=>{c.font={bold:true,color:{argb:'FF'+colours.navy}};c.alignment={vertical:'top',wrapText:true};});
readme.getColumn(2).eachCell(c=>{c.alignment={vertical:'top',wrapText:true};});
readme.getRows(2,notes.length).forEach((r,i)=>{if(i%2===0) r.eachCell(c=>c.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FF'+colours.paleBlue}}); r.height=34;});
readme.freezePanes={ySplit:2};

const master=wb.addWorksheet('Master Timetable');
master.columns=[{header:'Date',key:'[REDACTED_SECRET]',width:13},{header:'Day',key:'[REDACTED_SECRET]',width:12},{header:'Phase',key:'[REDACTED_SECRET]',width:31},{header:'School / Holiday',key:'[REDACTED_SECRET]',width:17},{header:'Time',key:'[REDACTED_SECRET]',width:16},{header:'Subject',key:'[REDACTED_SECRET]',width:23},{header:'Technique / task',key:'[REDACTED_SECRET]',width:45},{header:'Duration (min)',key:'[REDACTED_SECRET]',width:15},{header:'Priority',key:'[REDACTED_SECRET]',width:12},{header:'RAG / notes',key:'[REDACTED_SECRET]',width:24}];
const header=master.getRow(1); header.height=30; header.eachCell(c=>{c.font={bold:true,color:{argb:'FFFFFFFF'}};c.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FF'+colours.navy}};c.alignment={wrapText:true,vertical:'middle'};});
let rowNo=2;
for(let dt=cursor;dt<=end;dt=addDays(dt,1)){
  const school=isSchoolDay(dt), holiday=isHoliday(dt), day=dt.getUTCDay();
  const blocks= school ? [
    ['07:50–08:10','Flashcards / audio retrieval',20,0],['16:30–17:15','Focused content or worked examples',45,1],['17:30–18:15','Active recall / blurting / exam question',45,2],['19:00–19:30','Spaced review + error log',30,3]
  ] : holiday ? (day===0 ? [['10:00–10:45','Low-pressure retrieval / flashcards',45,0],['11:15–12:00','Targeted content',45,1],['14:00–14:45','Past-paper section + marking',45,2]] : [['09:30–10:20','Content / weak topic',50,0],['10:40–11:30','Active recall / blurting',50,1],['13:00–13:50','Timed questions / past paper',50,2],['14:10–15:00','Mark, correct and flashcards',50,3]]) : (day===0 ? [['10:00–10:45','Low-pressure retrieval / flashcards',45,0],['11:15–12:00','Targeted content',45,1],['14:00–14:45','Past-paper section + marking',45,2]] : [['09:30–10:20','Content / weak topic',50,0],['10:40–11:30','Active recall / blurting',50,1],['13:00–13:50','Timed questions / past paper',50,2],['14:10–15:00','Mark, correct and flashcards',50,3]]);
  const p=phase(dt), near=nearestExamSubject(dt)||[];
  blocks.forEach((b,i)=>{
    let subject;
    if(b[0].includes('Flashcards')||b[0].includes('Spaced')) subject=pickSubject(dt,i);
    else subject=pickSubject(dt,i);
    let task=b[1];
    if(p.startsWith('Foundation')) task += ' — use specification checklist; finish with 5-minute self-test';
    else if(p.startsWith('Coverage')) task += ' — complete a timed section, mark it, and add errors to log';
    else if(p.startsWith('Exam readiness')) task += ' — exam-style practice under time; prioritise '+(near[0]||subject)+' and review errors';
    else task += ' — short, targeted review for the next paper; stop early and protect sleep';
    if(subject==='Science') task += ' (rotate Biology / Chemistry / Physics by the Exam Calendar)';
    master.addRow({date:dt,day:dt.toLocaleDateString('en-GB',{weekday:'long',timeZone:'UTC'}),phase:p,status:school?'School day':holiday?'School holiday':'Weekend',time:b[0],subject,task,mins:b[2],priority:priority[subject]||1,notes:''});
    rowNo++;
  });
  if(day===0){const r=master.addRow({date:dt,day:'Sunday',phase:p,status:'Weekly reset',time:'15:30–16:00',subject:'Planning / wellbeing',task:'Review RAG status, move unfinished work to the buffer, prepare flashcards, then stop.',mins:30,priority:'—',notes:''}); r.getCell(7).font={italic:true};}
}
master.autoFilter={from:'A1',to:'J'+master.rowCount}; master.freezePanes={ySplit:1};
master.eachRow((r,i)=>{if(i>1){r.height=38; r.eachCell(c=>c.alignment={vertical:'top',wrapText:true}); const subj=r.getCell(6).value; const colour=subjectColours[subj]||colours.grey; r.getCell(6).fill={type:'pattern',pattern:'solid',fgColor:{argb:'FF'+colour}}; if(i%2===0) r.getCell(1).fill={type:'pattern',pattern:'solid',fgColor:{argb:'FF'+colours.paleBlue}};}});
master.getColumn('date').numFmt='dd/mm/yyyy';

const cal=wb.addWorksheet('Exam Calendar');
cal.columns=[{header:'Date',key:'[REDACTED_SECRET]',width:13},{header:'Session',key:'[REDACTED_SECRET]',width:12},{header:'Paper',key:'[REDACTED_SECRET]',width:34},{header:'Subject',key:'[REDACTED_SECRET]',width:24},{header:'Board',key:'[REDACTED_SECRET]',width:18},{header:'Duration / notes',key:'[REDACTED_SECRET]',width:32},{header:'Preparation focus',key:'[REDACTED_SECRET]',width:48}];
cal.getRow(1).eachCell(c=>{c.font={bold:true,color:{argb:'FFFFFFFF'}};c.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FF'+colours.navy}};c.alignment={wrapText:true};});
exams.forEach(e=>{let focus=''; if(e[2]==='Biology'||e[2]==='Chemistry'||e[2]==='Physics') focus='Specification recall → required practicals → equations → timed paper'; else if(e[2]==='French') focus='Vocabulary → listening/reading or writing structures → timed practice'; else if(e[2]==='Mathematics') focus='Formulae → mixed higher questions → timed paper and error correction'; else focus='Key knowledge → plans/structures → timed paper and self-marking'; cal.addRow({date:d(e[0]),session:e[4],paper:e[1],subject:e[2],board:e[3],notes:e[2]==='Biology'||e[2]==='Chemistry'||e[2]==='Physics'?'Check Combined/Triple duration':e[4].includes('clash')?'Exam-office supervised clash arrangement':'See school confirmation',focus});});
cal.addRow({date:d('2027-04-12'),session:'Window',paper:'French Speaking',subject:'French',board:'AQA',notes:'School schedules between 12 Apr and 21 May',focus:'Short, frequent speaking practice; confirm exact appointment with school'});
cal.addRow({date:d('2027-06-23'),session:'Reserve',paper:'National contingency day',subject:'All',board:'National',notes:'Keep free',focus:'Do not schedule travel or non-refundable commitments'});
cal.autoFilter={from:'A1',to:'G'+cal.rowCount}; cal.freezePanes={ySplit:1}; cal.getColumn('date').numFmt='dd/mm/yyyy'; cal.eachRow((r,i)=>{if(i>1){r.height=32;r.eachCell(c=>c.alignment={vertical:'top',wrapText:true}); const subj=r.getCell(4).value; r.getCell(4).fill={type:'pattern',pattern:'solid',fgColor:{argb:'FF'+(subjectColours[subj]||colours.grey)}};}});

const qa=wb.addWorksheet('Coverage & QA');
qa.columns=[{header:'Subject',key:'[REDACTED_SECRET]',width:24},{header:'Board',key:'[REDACTED_SECRET]',width:18},{header:'Predicted',key:'[REDACTED_SECRET]',width:12},{header:'Content coverage target',key:'[REDACTED_SECRET]',width:34},{header:'Past-paper target',key:'[REDACTED_SECRET]',width:28},{header:'Weekly review cadence',key:'[REDACTED_SECRET]',width:34},{header:'Owner / status',key:'[REDACTED_SECRET]',width:28}];
qa.getRow(1).eachCell(c=>{c.font={bold:true,color:{argb:'FFFFFFFF'}};c.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FF'+colours.navy}};c.alignment={wrapText:true};});
subjects.forEach(s=>qa.addRow({subject:s[0],board:s[1],grade:s[2],target:'All specification topics checked by 11 Apr; red/amber gaps revisited weekly',papers:s[0]==='French'?'Listening/reading + writing tasks weekly':'At least one timed section weekly from 15 Feb; full papers in exam-readiness phase',cadence:s[0]==='Mathematics'?'3 touches/week':s[0]==='English Literature'||s[0]==='English Language'?'3 touches/week':'2 touches/week',status:'Not started — update after each Sunday reset'}));
qa.addRow({subject:'Global QA',board:'—',grade:'—',target:'No subject has more than 7 days without a touch; no single day exceeds the planned blocks',papers:'Mark every timed task on the same day; maintain an error log',cadence:'Sunday RAG review and weekly buffer',status:'Check before publication / each Sunday'});
qa.autoFilter={from:'A1',to:'G'+qa.rowCount};qa.freezePanes={ySplit:1}; qa.eachRow((r,i)=>{if(i>1){r.height=42;r.eachCell(c=>c.alignment={vertical:'top',wrapText:true});r.getCell(1).fill={type:'pattern',pattern:'solid',fgColor:{argb:'FF'+(subjectColours[r.getCell(1).value]||colours.grey)}};}});

for(const ws of [readme,master,cal,qa]){ws.views=[{state:'frozen',ySplit:ws===readme?1:1}]; ws.pageSetup.orientation='landscape'; ws.pageSetup.fitToPage=true; ws.pageSetup.fitToWidth=1; ws.pageSetup.fitToHeight=0; ws.pageMargins={left:0.25,right:0.25,top:0.5,bottom:0.5,header:0.2,footer:0.2};}
wb.xlsx.writeFile(out).then(()=>console.log(out));
