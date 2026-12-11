'use strict';
module.exports = async (req,res) => {
 if(req.method!=='POST') return res.status(405).json({error:'Method not allowed.'});
 const key=String(process.env.OPENAI_API_KEY||'').trim();
 if(!key) return res.status(503).json({error:'AI Tutor is not configured. Add OPENAI_API_KEY in your deployment environment.'});
 const question=String(req.body?.question||'').trim();
 const subject=String(req.body?.subject||'JAMB preparation').slice(0,100);
 if(!question||question.length>6000) return res.status(400).json({error:'Enter a question of up to 6,000 characters.'});
 const upstream=await fetch('https://api.openai.com/v1/responses',{method:'POST',headers:{Authorization:`Bearer ${key}`,'Content-Type':'application/json'},body:JSON.stringify({model:process.env.OPENAI_MODEL||'gpt-4.1-mini',instructions:'You are a patient Nigerian JAMB UTME tutor. Explain accurately at the student’s level, use clear steps and examples, and help the student learn rather than merely giving unsupported answers. If unsure, say so. Do not claim your syllabus information is official; direct students to JAMB IBASS for current syllabus details.',input:`Subject: ${subject}\nStudent question: ${question}`,max_output_tokens:900})});
 const payload=await upstream.json().catch(()=>({}));
 if(!upstream.ok) return res.status(502).json({error:payload.error?.message||'OpenAI request failed.'});
 const answer=(payload.output||[]).flatMap(x=>x.content||[]).filter(x=>x.type==='output_text').map(x=>x.text).join('\n').trim();
 if(!answer) return res.status(502).json({error:'The tutor returned no answer. Please try again.'});
 return res.status(200).json({answer});
};
