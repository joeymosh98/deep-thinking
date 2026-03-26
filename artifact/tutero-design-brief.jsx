import { useState } from "react";

const C = {
  purple900: "#38085E",
  purple500: "#832EC5",
  purple400: "#AB5DDC",
  purple100: "#F3D5FC",
  purple50: "#FCF6FE",
  ivory: "#FAFAF8",
  white: "#FFFFFF",
  dark: "#1A1A2E",
  gray: "#5A5A70",
  grayLight: "#B4B2A9",
  grayBorder: "#E0DEEE",
  grayRow: "#F4F3FB",
  teal: "#0F6E56",
  tealBg: "#E1F5EE",
  coral: "#993C1D",
  coralBg: "#FAECE7",
  blue: "#185FA5",
  blueBg: "#E6F1FB",
  green: "#3B6D11",
  greenBg: "#EAF3DE",
  pink: "#993556",
  pinkBg: "#FBEAF0",
  amber: "#854F0B",
  amberBg: "#FAEEDA",
};

const sections = ["overview", "brand", "landing", "ads", "social"];
const sectionLabels = { overview: "Overview", brand: "Brand System", landing: "Landing Page", ads: "Ad Creative", social: "Social Strategy" };

/* ─── AD DATA ─── */
const ads = [
  { number:"01", name:"The Comparison", segment:"Tried ChatGPT", tags:["Competitive","High intent"], headline:"Stop reformatting\nChatGPT output.", sub:"This is what AI for teachers actually looks like.", concept:"Split-screen: raw ChatGPT text vs polished Tutero resource. The visual contrast IS the argument.", visual:"Top: dark ChatGPT interface, raw monospace text. Bottom: formatted Tutero resource with title, differentiation levels (Mild/Medium/Spicy), curriculum badge. 'vs' divider between. Ivory background.", cta:"Start creating — it's free", bg:"light" },
  { number:"02", name:"The Statement", segment:"Tried ChatGPT", tags:["Brand","Awareness"], headline:"Built for teachers.\nNot adapted from ChatGPT.", sub:"", concept:"Pure typography on deep purple. No screenshots — the confidence of the statement IS the brand. Mirrors the landing page hero.", visual:"Deep purple (#38085E) bg. Large Satoshi type. 'Built for teachers.' white. 'Not adapted from ChatGPT.' lighter purple (#AB5DDC). Logo top-left, CTA bottom.", cta:"Try it free", bg:"dark" },
  { number:"03", name:"The Validation", segment:"Tried ChatGPT", tags:["Competitive","Empathy"], headline:"You had the right instinct.\nAI should do this.", sub:"But ChatGPT wasn't built for your classroom. We were.", concept:"Validates the teacher's AI instinct, then redirects. 'What you got' vs 'What you wanted' format.", visual:"Side-by-side: dark ChatGPT mockup ('What you got') vs polished Tutero resource ('What you wanted'). Labels make it personal. Ivory background.", cta:"Get what you wanted →", bg:"light" },
  { number:"04", name:"Sunday Night", segment:"Time-Poor", tags:["Empathy","Time-saving"], headline:"Sunday, 10pm.", sub:"Still making Monday's worksheets?", concept:"Universal teacher pain point. The resource mockup with 'Created in 47 seconds' provides instant contrast.", visual:"Large '10pm' type top. Polished resource card titled 'Monday Period 1 — Fractions' with differentiation + '47 seconds' timestamp. Ivory background.", cta:"Get your Sundays back", bg:"light" },
  { number:"05", name:"The Number", segment:"Time-Poor", tags:["Data","Proof"], headline:"47 seconds.", sub:"That's how long it takes to create a curriculum-aligned, differentiated worksheet.", concept:"Leads with the single most impressive stat. Oversized number = scroll-stopper. Supporting stats make it credible.", visual:"Deep purple bg. Oversized '47' white + 'seconds' purple. Three stats row: 3 difficulty levels / 15 questions / 1 answer key. Minimal, data-forward.", cta:"Try it free", bg:"dark" },
  { number:"06", name:"The Prompt", segment:"Time-Poor", tags:["Competitive","Specificity"], headline:"You typed this into ChatGPT:", sub:"Then spent 45 minutes formatting the result.", concept:"Shows the exact prompt, then the formatted output. '45 minutes formatting' names the specific pain.", visual:"Teacher's prompt in gray input box. Then headline. Then 'With Tutero...' + polished resource. Ivory background.", cta:"Skip the formatting →", bg:"light" },
  { number:"07", name:"The Grid", segment:"Discovering AI", tags:["Awareness","Breadth"], headline:"Every resource\nyou can imagine.", sub:"For any subject. Created in minutes.", concept:"2×2 grid shows breadth across subjects. Resource type variety + multi-subject in one visual.", visual:"2×2 mini resource cards: Science (teal), English (coral), History (blue), Maths (purple). Each with subject tag + formatted lines. Ivory background.", cta:"Start creating — it's free", bg:"light" },
  { number:"08", name:"The Expansion", segment:"Discovering AI", tags:["Launch","Multi-subject"], headline:"Now available for\nevery subject.", sub:"Maths was just the beginning.", concept:"Multi-subject launch ad. Subject pill cloud makes breadth feel expansive. Every teacher should see their subject.", visual:"Deep purple bg. Subject pills in translucent colour-coded chips: Mathematics, Science, English, History, Geography, Languages, Art, Music, PE, Technology, Health, + more. CTA: 'Try your subject free'.", cta:"Try your subject free", bg:"dark" },
  { number:"09", name:"The Possibilities", segment:"Discovering AI", tags:["Aspirational","Social proof"], headline:"What would you teach if creating resources was effortless?", sub:"", concept:"Aspirational question + real teacher examples. Diversity expands perceived value. Each example is a different subject.", visual:"Headline top. Gray card with teacher examples: escape room, debate scaffold, fractions, vocabulary builder, parent letter. 'All created in under 2 minutes.' Ivory background.", cta:"What will you create?", bg:"light" },
  { number:"10", name:"The Mission", segment:"Brand Anthem", tags:["Brand","Top of funnel"], headline:"We're fixing that.", sub:"Teachers are creative professionals trapped in administrative workflows.", concept:"Brand anthem. No product shots — just the worldview. Designed to be screenshot'd and shared. Run for reach, not conversion.", visual:"Deep purple bg. Problem statement in smaller, lighter text. 'We're fixing that.' in large white. Thin divider. 'The AI teaching platform. Any subject. Any resource. Free.' below. Typographic only.", cta:"Start creating", bg:"dark" },
];

/* ─── RENDER FUNCTIONS FOR AD MOCKUPS ─── */
const MockResource = ({title, subject, subjectColor, subjectBg, showDiff=true, showLines=true, extra=null}) => (
  <div style={{background:"white",borderRadius:8,padding:12,border:`0.5px solid rgba(131,46,197,0.12)`}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
      <div style={{fontSize:10,fontWeight:500,color:C.purple500}}>{title}</div>
      {subject && <span style={{fontSize:7,fontWeight:500,padding:"1px 5px",borderRadius:3,background:subjectBg,color:subjectColor}}>{subject}</span>}
    </div>
    {showDiff && <div style={{display:"flex",gap:4,marginBottom:6}}>
      <div style={{flex:1,background:C.grayRow,borderRadius:4,padding:"4px 3px",textAlign:"center",fontSize:7,fontWeight:500,color:C.gray}}>Mild</div>
      <div style={{flex:1,background:C.grayRow,borderRadius:4,padding:"4px 3px",textAlign:"center",fontSize:7,fontWeight:500,color:C.gray}}>Medium</div>
      <div style={{flex:1,background:C.purple100,borderRadius:4,padding:"4px 3px",textAlign:"center",fontSize:7,fontWeight:500,color:C.purple500}}>Spicy</div>
    </div>}
    {showLines && <>
      <div style={{height:1.5,background:C.grayBorder,borderRadius:1,marginBottom:2}}></div>
      <div style={{height:1.5,background:C.grayBorder,borderRadius:1,width:"70%",marginBottom:2}}></div>
      <div style={{height:1.5,background:C.grayBorder,borderRadius:1,width:"85%"}}></div>
    </>}
    {extra}
  </div>
);

const MockChatGPT = ({lines}) => (
  <div style={{background:"#2D2D2D",borderRadius:8,padding:10}}>
    <div style={{fontSize:8,color:"#888",fontWeight:500,marginBottom:4}}>ChatGPT</div>
    <div style={{fontSize:8,color:"#AAA",lineHeight:1.6,fontFamily:"monospace"}}>{lines}</div>
  </div>
);

const AdCTA = ({text, dark=false}) => (
  <div style={{display:"inline-block",background:C.purple500,color:"white",fontSize:10,fontWeight:500,padding:"7px 16px",borderRadius:6}}>{text}</div>
);

const adRenderers = {
  "01": () => (
    <div style={{background:C.ivory,width:"100%",height:"100%",padding:"20px 18px",display:"flex",flexDirection:"column",justifyContent:"space-between"}}>
      <div>
        <div style={{fontSize:8,letterSpacing:"0.1em",textTransform:"uppercase",fontWeight:500,color:C.purple500,marginBottom:10}}>tutero.ai</div>
        <div style={{fontSize:18,fontWeight:500,color:C.dark,letterSpacing:"-0.02em",lineHeight:1.15,marginBottom:4}}>Stop reformatting ChatGPT output.</div>
        <div style={{fontSize:11,color:C.gray,marginBottom:12}}>This is what AI for teachers actually looks like.</div>
      </div>
      <div>
        <MockChatGPT lines={<>Here are 15 questions about<br/>photosynthesis for Year 8:<br/>1. What is photosynthesis?<br/>2. Name the organelle...</>}/>
        <div style={{textAlign:"center",fontSize:9,color:C.purple400,margin:"6px 0",fontWeight:500}}>vs</div>
        <MockResource title="Year 8 Science — Photosynthesis" subject="Australian Curriculum" subjectColor={C.teal} subjectBg={C.tealBg}/>
        <div style={{marginTop:10,textAlign:"center"}}><AdCTA text="Start creating — it's free"/></div>
      </div>
    </div>
  ),
  "02": () => (
    <div style={{background:C.purple900,width:"100%",height:"100%",padding:"20px 18px",display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",textAlign:"center",position:"relative"}}>
      <div style={{position:"absolute",top:"-15%",left:"50%",transform:"translateX(-50%)",width:"120%",height:"40%",background:"radial-gradient(ellipse,rgba(131,46,197,0.12) 0%,transparent 70%)"}}></div>
      <div style={{position:"absolute",top:16,left:18,fontSize:9,fontWeight:500,color:"rgba(255,255,255,0.5)"}}>tutero.ai</div>
      <div style={{position:"relative"}}>
        <div style={{fontSize:8,letterSpacing:"0.12em",textTransform:"uppercase",fontWeight:500,color:C.purple400,marginBottom:14}}>The AI teaching platform.</div>
        <div style={{fontSize:24,fontWeight:500,color:"white",letterSpacing:"-0.03em",lineHeight:1.1,marginBottom:4}}>Built for teachers.</div>
        <div style={{fontSize:24,fontWeight:500,color:C.purple400,letterSpacing:"-0.03em",lineHeight:1.1,marginBottom:18}}>Not adapted from ChatGPT.</div>
        <div style={{fontSize:10,color:"rgba(255,255,255,0.45)",lineHeight:1.6,marginBottom:16}}>Curriculum-aligned lessons, worksheets,<br/>quizzes — in under 60 seconds.</div>
        <AdCTA text="Try it free"/>
        <div style={{fontSize:8,color:"rgba(255,255,255,0.25)",marginTop:8}}>Free for every teacher</div>
      </div>
    </div>
  ),
  "03": () => (
    <div style={{background:C.ivory,width:"100%",height:"100%",padding:"20px 18px",display:"flex",flexDirection:"column",justifyContent:"space-between"}}>
      <div>
        <div style={{fontSize:8,letterSpacing:"0.1em",textTransform:"uppercase",fontWeight:500,color:C.purple500,marginBottom:10}}>tutero.ai</div>
        <div style={{fontSize:18,fontWeight:500,color:C.dark,letterSpacing:"-0.02em",lineHeight:1.15,marginBottom:2}}>You had the right instinct.</div>
        <div style={{fontSize:18,fontWeight:500,color:C.purple500,letterSpacing:"-0.02em",lineHeight:1.15,marginBottom:8}}>AI should do this.</div>
        <div style={{fontSize:11,color:C.gray}}>But ChatGPT wasn't built for your classroom. We were.</div>
      </div>
      <div>
        <div style={{display:"flex",gap:8}}>
          <div style={{flex:1}}>
            <MockChatGPT lines={<>Here are some questions<br/>about photosynthesis:<br/>1. What is...<br/>2. Name the...</>}/>
            <div style={{textAlign:"center",fontSize:8,color:C.grayLight,marginTop:4,fontWeight:500}}>What you got</div>
          </div>
          <div style={{flex:1}}>
            <MockResource title="Science Quiz" subject="Curriculum" subjectColor={C.teal} subjectBg={C.tealBg}/>
            <div style={{textAlign:"center",fontSize:8,color:C.purple500,marginTop:4,fontWeight:500}}>What you wanted</div>
          </div>
        </div>
        <div style={{marginTop:10,textAlign:"center"}}><AdCTA text="Get what you wanted →"/></div>
      </div>
    </div>
  ),
  "04": () => (
    <div style={{background:C.ivory,width:"100%",height:"100%",padding:"20px 18px",display:"flex",flexDirection:"column",justifyContent:"space-between",textAlign:"center"}}>
      <div>
        <div style={{fontSize:8,letterSpacing:"0.1em",textTransform:"uppercase",fontWeight:500,color:C.purple500,marginBottom:14}}>tutero.ai</div>
        <div style={{fontSize:28,fontWeight:500,color:C.dark,letterSpacing:"-0.03em",lineHeight:1.1,marginBottom:4}}>Sunday, 10pm.</div>
        <div style={{fontSize:13,color:C.gray}}>Still making Monday's worksheets?</div>
      </div>
      <div style={{textAlign:"left"}}>
        <MockResource title="Monday Period 1 — Fractions" extra={
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:6}}>
            <span style={{fontSize:7,fontWeight:500,padding:"1px 5px",borderRadius:3,background:C.purple100,color:C.purple500}}>Mathematics</span>
            <span style={{fontSize:8,color:C.purple400,fontWeight:500}}>Created in 47 seconds</span>
          </div>
        }/>
        <div style={{textAlign:"center",fontSize:10,color:C.gray,margin:"8px 0"}}>Curriculum-aligned. Differentiated. Ready to print.</div>
        <div style={{textAlign:"center"}}><AdCTA text="Get your Sundays back"/></div>
      </div>
    </div>
  ),
  "05": () => (
    <div style={{background:C.purple900,width:"100%",height:"100%",padding:"20px 18px",display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",textAlign:"center",position:"relative"}}>
      <div style={{position:"absolute",top:16,left:18,fontSize:9,fontWeight:500,color:"rgba(255,255,255,0.5)"}}>tutero.ai</div>
      <div style={{display:"flex",alignItems:"baseline",gap:4,marginBottom:6}}>
        <span style={{fontSize:52,fontWeight:500,color:"white",letterSpacing:"-0.04em"}}>47</span>
        <span style={{fontSize:16,fontWeight:500,color:C.purple400}}>seconds</span>
      </div>
      <div style={{fontSize:11,color:"rgba(255,255,255,0.5)",lineHeight:1.6,marginBottom:18,maxWidth:200}}>That's how long it takes to create a curriculum-aligned, differentiated worksheet.</div>
      <div style={{height:0.5,background:"rgba(171,93,220,0.3)",width:140,marginBottom:18}}></div>
      <div style={{display:"flex",gap:20,marginBottom:18}}>
        {[["3","difficulty levels"],["15","questions"],["1","answer key"]].map(([n,l],i) => (
          <div key={i} style={{textAlign:"center"}}>
            <div style={{fontSize:20,fontWeight:500,color:"white"}}>{n}</div>
            <div style={{fontSize:8,color:"rgba(255,255,255,0.35)"}}>{l}</div>
          </div>
        ))}
      </div>
      <AdCTA text="Try it free"/>
    </div>
  ),
  "06": () => (
    <div style={{background:C.ivory,width:"100%",height:"100%",padding:"20px 18px",display:"flex",flexDirection:"column",justifyContent:"space-between"}}>
      <div>
        <div style={{fontSize:8,letterSpacing:"0.1em",textTransform:"uppercase",fontWeight:500,color:C.purple500,marginBottom:10}}>tutero.ai</div>
        <div style={{fontSize:16,fontWeight:500,color:C.dark,letterSpacing:"-0.02em",lineHeight:1.15,marginBottom:8}}>You typed this into ChatGPT:</div>
        <div style={{background:C.grayRow,borderRadius:8,padding:10,marginBottom:8}}>
          <div style={{fontSize:10,color:C.gray,lineHeight:1.5,fontStyle:"italic"}}>"Make me a Year 8 quiz on photosynthesis with 15 questions at three difficulty levels aligned to the Australian Curriculum"</div>
        </div>
        <div style={{fontSize:16,fontWeight:500,color:C.dark,letterSpacing:"-0.02em",lineHeight:1.15}}>Then spent 45 minutes formatting the result.</div>
      </div>
      <div>
        <div style={{fontSize:10,color:C.purple500,fontWeight:500,marginBottom:6,textAlign:"center"}}>With Tutero, that same prompt gives you:</div>
        <MockResource title="Year 8 Science — Photosynthesis" subject="Australian Curriculum" subjectColor={C.teal} subjectBg={C.tealBg} extra={
          <div style={{textAlign:"right",marginTop:4}}><span style={{fontSize:7,color:C.purple400,fontWeight:500}}>Ready to print</span></div>
        }/>
        <div style={{marginTop:10,textAlign:"center"}}><AdCTA text="Skip the formatting →"/></div>
      </div>
    </div>
  ),
  "07": () => (
    <div style={{background:C.ivory,width:"100%",height:"100%",padding:"20px 18px",display:"flex",flexDirection:"column",justifyContent:"space-between"}}>
      <div>
        <div style={{fontSize:8,letterSpacing:"0.1em",textTransform:"uppercase",fontWeight:500,color:C.purple500,marginBottom:10}}>tutero.ai</div>
        <div style={{fontSize:18,fontWeight:500,color:C.dark,letterSpacing:"-0.02em",lineHeight:1.15,marginBottom:4}}>Every resource you can imagine.</div>
        <div style={{fontSize:10,color:C.gray}}>For any subject. Created in minutes.</div>
      </div>
      <div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6,marginBottom:10}}>
          {[
            {s:"Science",c:C.teal,b:C.tealBg,t:"Photosynthesis Quiz",ty:"Assessment"},
            {s:"English",c:C.coral,b:C.coralBg,t:"Persuasive Writing",ty:"Scaffold"},
            {s:"History",c:C.blue,b:C.blueBg,t:"WW2 Debate",ty:"Activity"},
            {s:"Maths",c:C.purple500,b:C.purple100,t:"Fractions",ty:"Worksheet"},
          ].map((item,i) => (
            <div key={i} style={{background:"white",borderRadius:8,padding:10,border:"0.5px solid rgba(131,46,197,0.06)"}}>
              <span style={{fontSize:7,fontWeight:500,padding:"1px 5px",borderRadius:3,background:item.b,color:item.c,display:"inline-block",marginBottom:4}}>{item.s}</span>
              <div style={{fontSize:9,fontWeight:500,color:C.dark,marginBottom:1}}>{item.t}</div>
              <div style={{fontSize:8,color:C.grayLight,marginBottom:5}}>{item.ty}</div>
              <div style={{height:1.5,background:C.grayBorder,borderRadius:1,marginBottom:2}}></div>
              <div style={{height:1.5,background:C.grayBorder,borderRadius:1,width:"65%"}}></div>
            </div>
          ))}
        </div>
        <div style={{textAlign:"center"}}><AdCTA text="Start creating — it's free"/></div>
      </div>
    </div>
  ),
  "08": () => (
    <div style={{background:C.purple900,width:"100%",height:"100%",padding:"20px 18px",display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",textAlign:"center",position:"relative"}}>
      <div style={{position:"absolute",top:16,left:18,fontSize:9,fontWeight:500,color:"rgba(255,255,255,0.5)"}}>tutero.ai</div>
      <div style={{fontSize:22,fontWeight:500,color:"white",letterSpacing:"-0.02em",lineHeight:1.1,marginBottom:6}}>Now available for every subject.</div>
      <div style={{fontSize:10,color:"rgba(255,255,255,0.35)",marginBottom:16}}>Maths was just the beginning.</div>
      <div style={{display:"flex",flexWrap:"wrap",justifyContent:"center",gap:4,maxWidth:240,marginBottom:16}}>
        {[
          {n:"Mathematics",b:"rgba(243,213,252,0.15)",c:"#F3D5FC"},
          {n:"Science",b:"rgba(225,245,238,0.15)",c:"#9FE1CB"},
          {n:"English",b:"rgba(250,236,231,0.15)",c:"#F5C4B3"},
          {n:"History",b:"rgba(230,241,251,0.15)",c:"#B5D4F4"},
          {n:"Geography",b:"rgba(234,243,222,0.15)",c:"#C0DD97"},
          {n:"Languages",b:"rgba(251,234,240,0.15)",c:"#F4C0D1"},
          {n:"Art",b:"rgba(250,238,218,0.15)",c:"#FAC775"},
          {n:"Music",b:"rgba(251,234,240,0.15)",c:"#F4C0D1"},
          {n:"PE",b:"rgba(225,245,238,0.15)",c:"#9FE1CB"},
          {n:"Tech",b:"rgba(230,241,251,0.15)",c:"#B5D4F4"},
          {n:"Health",b:"rgba(234,243,222,0.15)",c:"#C0DD97"},
          {n:"+ more",b:"rgba(255,255,255,0.05)",c:"rgba(255,255,255,0.3)"},
        ].map((s,i) => (
          <span key={i} style={{fontSize:8,fontWeight:500,padding:"3px 8px",borderRadius:4,background:s.b,color:s.c}}>{s.n}</span>
        ))}
      </div>
      <AdCTA text="Try your subject free"/>
    </div>
  ),
  "09": () => (
    <div style={{background:C.ivory,width:"100%",height:"100%",padding:"20px 18px",display:"flex",flexDirection:"column",justifyContent:"space-between"}}>
      <div>
        <div style={{fontSize:8,letterSpacing:"0.1em",textTransform:"uppercase",fontWeight:500,color:C.purple500,marginBottom:10}}>tutero.ai</div>
        <div style={{fontSize:16,fontWeight:500,color:C.dark,letterSpacing:"-0.02em",lineHeight:1.2}}>What would you teach if creating resources was effortless?</div>
      </div>
      <div>
        <div style={{background:C.grayRow,borderRadius:8,padding:12,marginBottom:8}}>
          <div style={{fontSize:8,color:C.purple400,fontWeight:500,marginBottom:6}}>Teachers are creating:</div>
          {["An escape room for revision week","A debate scaffold for Year 10 History","Differentiated fractions for my 3 groups","A vocabulary builder for Spanish Year 7","A parent letter explaining our new approach"].map((t,i) => (
            <div key={i} style={{fontSize:9,color:C.gray,lineHeight:1.9,paddingLeft:6,borderLeft:i===0?`2px solid ${C.purple500}`:"2px solid transparent"}}>"{t}"</div>
          ))}
        </div>
        <div style={{textAlign:"center",fontSize:9,color:C.gray,marginBottom:8}}>All created in under 2 minutes. All free.</div>
        <div style={{textAlign:"center"}}><AdCTA text="What will you create?"/></div>
      </div>
    </div>
  ),
  "10": () => (
    <div style={{background:C.purple900,width:"100%",height:"100%",padding:"20px 18px",display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",textAlign:"center",position:"relative"}}>
      <div style={{position:"absolute",top:16,left:18,fontSize:9,fontWeight:500,color:"rgba(255,255,255,0.5)"}}>tutero.ai</div>
      <div style={{fontSize:12,color:"rgba(255,255,255,0.4)",lineHeight:1.6,marginBottom:16,maxWidth:220}}>Teachers are creative professionals trapped in administrative workflows.</div>
      <div style={{height:0.5,background:"rgba(171,93,220,0.25)",width:80,marginBottom:16}}></div>
      <div style={{fontSize:26,fontWeight:500,color:"white",letterSpacing:"-0.03em",lineHeight:1.1,marginBottom:20}}>We're fixing that.</div>
      <div style={{fontSize:10,color:"rgba(255,255,255,0.3)",lineHeight:1.6,marginBottom:16}}>The AI teaching platform.<br/>Any subject. Any resource. Free.</div>
      <AdCTA text="Start creating"/>
    </div>
  ),
};

/* ─── MAIN COMPONENT ─── */
export default function ProjectBrief() {
  const [activeSection, setActiveSection] = useState("overview");
  const [adFilter, setAdFilter] = useState("All");
  const [expandedAd, setExpandedAd] = useState(null);
  const [weekF, setWeekF] = useState("All");
  const [pillarF, setPillarF] = useState("All");
  const [expandedVideo, setExpandedVideo] = useState(null);
  const segmentFilters = ["All","Tried ChatGPT","Time-Poor","Discovering AI","Brand Anthem"];
  const filteredAds = adFilter === "All" ? ads : ads.filter(a => a.segment === adFilter);

  const Pill = ({children, active, onClick, small}) => (
    <button onClick={onClick} style={{fontSize:small?11:12,fontWeight:500,padding:small?"4px 10px":"6px 14px",borderRadius:6,border:"0.5px solid",borderColor:active?C.purple500:"#E0DEEE",background:active?C.purple100:"transparent",color:active?C.purple500:"#5A5A70",cursor:"pointer",transition:"all 0.15s"}}>
      {children}
    </button>
  );

  const SectionDivider = ({label}) => (
    <div style={{display:"flex",alignItems:"center",gap:12,margin:"32px 0 20px"}}>
      <div style={{fontSize:10,letterSpacing:"0.12em",textTransform:"uppercase",fontWeight:500,color:C.purple500,whiteSpace:"nowrap"}}>{label}</div>
      <div style={{flex:1,height:0.5,background:C.grayBorder}}></div>
    </div>
  );

  const InfoRow = ({label, children}) => (
    <div style={{display:"flex",gap:12,marginBottom:10,fontSize:13,lineHeight:1.6}}>
      <div style={{width:120,minWidth:120,fontWeight:500,color:C.purple500,fontSize:11,paddingTop:2}}>{label}</div>
      <div style={{color:C.dark}}>{children}</div>
    </div>
  );

  const ColorSwatch = ({hex, name, usage}) => (
    <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>
      <div style={{width:36,height:36,borderRadius:8,background:hex,border:"0.5px solid rgba(0,0,0,0.06)",flexShrink:0}}></div>
      <div>
        <div style={{fontSize:12,fontWeight:500,color:C.dark}}>{name} <span style={{color:C.grayLight,fontWeight:400,fontFamily:"monospace",fontSize:11}}>{hex}</span></div>
        <div style={{fontSize:11,color:C.gray}}>{usage}</div>
      </div>
    </div>
  );

  const SubjectTag = ({name, color, bg}) => (
    <span style={{display:"inline-block",fontSize:11,fontWeight:500,padding:"3px 10px",borderRadius:5,background:bg,color:color,margin:2}}>{name}</span>
  );

  return (
    <div style={{fontFamily:"'Satoshi','Inter',system-ui,sans-serif",maxWidth:720,margin:"0 auto",padding:"0.5rem 0"}}>

      {/* Header */}
      <div style={{marginBottom:8}}>
        <div style={{fontSize:10,letterSpacing:"0.14em",textTransform:"uppercase",fontWeight:500,color:C.purple500,marginBottom:6}}>tutero.ai — confidential</div>
        <div style={{fontSize:22,fontWeight:500,color:"var(--color-text-primary)",letterSpacing:"-0.025em",lineHeight:1.2}}>Design team project brief</div>
        <div style={{fontSize:13,color:"var(--color-text-secondary)",marginTop:4}}>Multi-subject launch — brand, landing page, ad creative, social strategy</div>
        <div style={{fontSize:11,color:"var(--color-text-tertiary)",marginTop:4}}>March 2026 · Prepared by Joey Moshinsky</div>
      </div>

      {/* Nav */}
      <div style={{display:"flex",flexWrap:"wrap",gap:4,margin:"16px 0",padding:"12px 0",borderTop:"0.5px solid var(--color-border-tertiary)",borderBottom:"0.5px solid var(--color-border-tertiary)"}}>
        {sections.map(s => (
          <Pill key={s} active={activeSection===s} onClick={() => setActiveSection(s)}>{sectionLabels[s]}</Pill>
        ))}
      </div>

      {/* ─── OVERVIEW ─── */}
      {activeSection === "overview" && (
        <div>
          <SectionDivider label="Project context"/>
          <div style={{fontSize:14,color:"var(--color-text-primary)",lineHeight:1.7,marginBottom:16}}>
            tutero.ai is launching multi-subject support — expanding from maths into every subject. This is the first major step toward becoming the AI teaching platform (think: Canva for teaching). This brief covers the four coordinated workstreams that need to ship together.
          </div>

          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:20}}>
            {[
              {n:"01",t:"Brand system",d:"Evolved visual identity — typography, colour, layout principles"},
              {n:"02",t:"Landing page",d:"New tutero.ai homepage with PLG resource creation form"},
              {n:"03",t:"Ad creative",d:"10 Facebook ads across 3 audience segments"},
              {n:"04",t:"Social strategy",d:"Content playbook for TikTok, IG Reels, YT Shorts"},
            ].map((p,i) => (
              <div key={i} style={{background:"var(--color-background-secondary)",borderRadius:10,padding:14,border:"0.5px solid var(--color-border-tertiary)"}}>
                <div style={{fontSize:10,fontWeight:500,color:C.purple500,marginBottom:4}}>Project {p.n}</div>
                <div style={{fontSize:13,fontWeight:500,color:"var(--color-text-primary)",marginBottom:2}}>{p.t}</div>
                <div style={{fontSize:11,color:"var(--color-text-secondary)",lineHeight:1.5}}>{p.d}</div>
              </div>
            ))}
          </div>

          <SectionDivider label="Timeline"/>
          <div style={{display:"flex",gap:6,marginBottom:20}}>
            {[
              {label:"Beta launch",date:"Mid-April 2026",color:C.purple100,text:C.purple500},
              {label:"Assets ready",date:"Early June 2026",color:C.tealBg,text:C.teal},
              {label:"Marketing launch",date:"Mid-June 2026",color:C.coralBg,text:C.coral},
            ].map((t,i) => (
              <div key={i} style={{flex:1,background:t.color,borderRadius:8,padding:10,textAlign:"center"}}>
                <div style={{fontSize:11,fontWeight:500,color:t.text}}>{t.label}</div>
                <div style={{fontSize:10,color:t.text,opacity:0.7,marginTop:2}}>{t.date}</div>
              </div>
            ))}
          </div>

          <SectionDivider label="Positioning"/>
          <div style={{background:"var(--color-background-secondary)",borderRadius:10,padding:16,marginBottom:12,border:"0.5px solid var(--color-border-tertiary)"}}>
            <div style={{fontSize:16,fontWeight:500,color:"var(--color-text-primary)",letterSpacing:"-0.02em",marginBottom:8}}>tutero.ai is the AI teaching platform.</div>
            <div style={{fontSize:13,color:"var(--color-text-secondary)",lineHeight:1.7}}>Create curriculum-aligned resources for any subject, any year level, any student — in minutes. Built for teachers. Not adapted from ChatGPT.</div>
          </div>
          <InfoRow label="Category">AI teaching platform</InfoRow>
          <InfoRow label="Voice">Confident, direct, slightly provocative. Not warm-colleague — more like a founder who's also a teacher.</InfoRow>
          <InfoRow label="North star">The Canva for teaching. We don't say this externally yet — the product earns it.</InfoRow>
          <InfoRow label="Key line">"We started with maths because we wanted to get it right. Now tutero.ai works for every subject you teach."</InfoRow>
        </div>
      )}

      {/* ─── BRAND SYSTEM ─── */}
      {activeSection === "brand" && (
        <div>
          <SectionDivider label="Typography"/>
          <InfoRow label="Primary font">Satoshi (fontshare.com) — geometric sans with personality</InfoRow>
          <InfoRow label="Headlines">500 weight, tight tracking (-0.02em to -0.03em). Never bold (700). Never italic.</InfoRow>
          <InfoRow label="Body">400 weight, 1.6 line-height, #5A5A70 on light backgrounds</InfoRow>
          <InfoRow label="Confidence">Comes from size + tracking, not weight. Big type, short copy, full stops.</InfoRow>

          <div style={{background:"var(--color-background-secondary)",borderRadius:10,padding:16,margin:"16px 0",border:"0.5px solid var(--color-border-tertiary)"}}>
            <div style={{fontSize:28,fontWeight:500,letterSpacing:"-0.03em",color:"var(--color-text-primary)",marginBottom:4}}>The AI teaching platform.</div>
            <div style={{fontSize:16,color:"var(--color-text-secondary)",marginBottom:8}}>Create anything. Teach everything.</div>
            <div style={{fontSize:12,color:"var(--color-text-tertiary)"}}>Satoshi 500 / -0.03em / sentence case</div>
          </div>

          <SectionDivider label="Colour palette"/>
          <div style={{marginBottom:8,fontSize:12,color:"var(--color-text-secondary)"}}>Purple is the signal. Everything else is neutral. Purple means "act here."</div>

          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:0,marginTop:12}}>
            <div>
              <div style={{fontSize:10,fontWeight:500,color:C.purple500,marginBottom:8,letterSpacing:"0.08em",textTransform:"uppercase"}}>Primary</div>
              <ColorSwatch hex={C.purple900} name="Purple 900" usage="Deep backgrounds, dark accents"/>
              <ColorSwatch hex={C.purple500} name="Purple 500" usage="Main brand — CTAs, key accents"/>
              <ColorSwatch hex={C.purple400} name="Purple 400" usage="Hover states, secondary"/>
              <ColorSwatch hex={C.purple100} name="Purple 100" usage="Light tint backgrounds"/>
              <ColorSwatch hex={C.purple50} name="Purple 50" usage="Near-white tint"/>
            </div>
            <div>
              <div style={{fontSize:10,fontWeight:500,color:C.purple500,marginBottom:8,letterSpacing:"0.08em",textTransform:"uppercase"}}>Neutral</div>
              <ColorSwatch hex={C.ivory} name="Ivory" usage="Page background"/>
              <ColorSwatch hex={C.white} name="White" usage="Cards, surfaces"/>
              <ColorSwatch hex={C.dark} name="Dark" usage="Headlines, primary text"/>
              <ColorSwatch hex={C.gray} name="Gray" usage="Body text, descriptions"/>
              <ColorSwatch hex={C.grayBorder} name="Border" usage="Dividers, card borders"/>
            </div>
          </div>

          <SectionDivider label="Subject colour system"/>
          <div style={{fontSize:12,color:"var(--color-text-secondary)",marginBottom:10}}>Consistent across landing page, ads, and social. Each subject gets a tint (background) and accent (text) from the same ramp.</div>
          <div style={{display:"flex",flexWrap:"wrap",gap:4}}>
            <SubjectTag name="Mathematics" color={C.purple500} bg={C.purple100}/>
            <SubjectTag name="Science" color={C.teal} bg={C.tealBg}/>
            <SubjectTag name="English" color={C.coral} bg={C.coralBg}/>
            <SubjectTag name="History" color={C.blue} bg={C.blueBg}/>
            <SubjectTag name="Geography" color={C.green} bg={C.greenBg}/>
            <SubjectTag name="Languages" color={C.pink} bg={C.pinkBg}/>
            <SubjectTag name="Art" color={C.amber} bg={C.amberBg}/>
            <SubjectTag name="PE" color={C.teal} bg={C.tealBg}/>
            <SubjectTag name="Technology" color={C.blue} bg={C.blueBg}/>
            <SubjectTag name="Health" color={C.green} bg={C.greenBg}/>
            <SubjectTag name="Music" color={C.pink} bg={C.pinkBg}/>
          </div>

          <SectionDivider label="Design principles"/>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
            {[
              {t:"Typography-led",d:"Big confident type does the design work. Minimal decoration. The copy is the design."},
              {t:"Warm, not cold",d:"Ivory backgrounds, not pure white. This is for teachers who love aesthetic things."},
              {t:"Purple as signal",d:"Purple for CTAs and key moments only. Everything else neutral."},
              {t:"Product as proof",d:"Polished UI mockups. No stock photography of teachers."},
              {t:"Subtle corners",d:"8px border-radius. NOT fully rounded pills. More grown-up."},
              {t:"Cards for content",d:"White cards on ivory with very subtle purple-tinted borders."},
            ].map((p,i) => (
              <div key={i} style={{background:"var(--color-background-secondary)",borderRadius:8,padding:12,border:"0.5px solid var(--color-border-tertiary)"}}>
                <div style={{fontSize:12,fontWeight:500,color:C.purple500,marginBottom:3}}>{p.t}</div>
                <div style={{fontSize:11,color:"var(--color-text-secondary)",lineHeight:1.5}}>{p.d}</div>
              </div>
            ))}
          </div>

          <SectionDivider label="Do NOT"/>
          <div style={{fontSize:12,color:"var(--color-text-secondary)",lineHeight:1.8}}>
            No gradients on backgrounds. No stock photography. No emoji in headlines. No bold italic serif headlines. No fully rounded pill buttons. No "AI-powered" language. No pastel rainbow cards.
          </div>
        </div>
      )}

      {/* ─── LANDING PAGE ─── */}
      {activeSection === "landing" && (
        <div>
          <SectionDivider label="Page structure"/>
          <div style={{fontSize:13,color:"var(--color-text-secondary)",lineHeight:1.7,marginBottom:16}}>Single scroll page. The hero IS the product — an interactive resource creation form that makes teachers feel like they're already using tutero.ai. Every section below the fold reinforces the hero's promise.</div>

          {[
            {n:"01",t:"Hero + PLG form",d:"Headline: 'Built for teachers. Not adapted from ChatGPT.' Interactive form with topic input, resource type chips, subject chips, curriculum chips, and Create Resource button. This IS the product experience.",key:"The form should cycle placeholder examples. Resource types: Worksheet, Lesson Plan, Assessment, Slideshow, Escape Room, Revision Activity, Rubric, Vocabulary Builder, Reading Comprehension, Lab Report, Creative Writing Scaffold."},
            {n:"02",t:"Empathy / Problem",d:"'You became a teacher to teach. Not to spend Sunday making worksheets.' → 'So we built something that actually works.' Text-only section. Let the words land.",key:"No images. Generous whitespace. The restraint is the point."},
            {n:"03",t:"How it works",d:"Three steps: Describe it → Create it → Make it yours. Show the product experience, not just describe it.",key:"Step 1 shows an input mimicking the product. Steps 2-3 show resource generation and AI editing."},
            {n:"04",t:"Resource showcase",d:"Grid of resource type cards with mini mockups. Shows breadth. Each card subtly shows a different subject.",key:"14 resource types. Schematic mockups (lines for text, blocks for elements). Subject diversity through examples."},
            {n:"05",t:"The comparison",d:"Three columns: Generic AI vs Resource Banks vs Tutero AI. The visual contrast is the argument.",key:"Tutero column visually elevated — larger, purple border. Others deliberately less polished."},
            {n:"06",t:"Subject expansion",d:"'Now available for every subject. Maths was just the beginning.' Grid of subject pills with colour coding.",key:"Match the subject colour system from brand guidelines. '+ More launching monthly' tag."},
            {n:"07",t:"Pricing",d:"Three cards: Free ($0), Educator ($8/mo), Schools (Custom). Free card most prominent.",key:"Free tier is the PLG mechanism. Don't make the paid card the hero — make free the star."},
            {n:"08",t:"Final CTA",d:"'What would you teach if creating resources was effortless?' Large button, purple-50 tinted background.",key:"Callback to the possibility, not the product. End on ambition."},
          ].map((s,i) => (
            <div key={i} style={{background:"var(--color-background-secondary)",borderRadius:10,padding:14,marginBottom:8,border:"0.5px solid var(--color-border-tertiary)"}}>
              <div style={{display:"flex",gap:8,alignItems:"baseline",marginBottom:4}}>
                <span style={{fontSize:10,fontWeight:500,color:C.purple500}}>Section {s.n}</span>
                <span style={{fontSize:13,fontWeight:500,color:"var(--color-text-primary)"}}>{s.t}</span>
              </div>
              <div style={{fontSize:12,color:"var(--color-text-secondary)",lineHeight:1.6,marginBottom:6}}>{s.d}</div>
              <div style={{fontSize:11,color:C.purple400,lineHeight:1.5,fontStyle:"italic"}}>{s.key}</div>
            </div>
          ))}
        </div>
      )}

      {/* ─── AD CREATIVE ─── */}
      {activeSection === "ads" && (
        <div>
          <SectionDivider label="10 static ads — 1080 × 1350 (4:5)"/>
          <div style={{fontSize:13,color:"var(--color-text-secondary)",lineHeight:1.7,marginBottom:12}}>Brand awareness and positioning ads across three audience segments. Each mockup below shows the visual layout — reproduce at full resolution using the brand system specs.</div>

          <div style={{display:"flex",flexWrap:"wrap",gap:4,marginBottom:16}}>
            {segmentFilters.map(s => <Pill key={s} small active={adFilter===s} onClick={() => setAdFilter(s)}>{s}</Pill>)}
          </div>

          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(200px, 1fr))",gap:12}}>
            {filteredAds.map(ad => (
              <div key={ad.number} style={{background:"var(--color-background-primary)",borderRadius:10,border:"0.5px solid var(--color-border-tertiary)",overflow:"hidden",cursor:"pointer",transition:"box-shadow 0.15s"}} onClick={() => setExpandedAd(expandedAd===ad.number?null:ad.number)}>
                <div style={{width:"100%",aspectRatio:"4/5",position:"relative",overflow:"hidden"}}>
                  {adRenderers[ad.number]()}
                </div>
                <div style={{padding:"8px 12px",borderTop:"0.5px solid var(--color-border-tertiary)"}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                    <div>
                      <span style={{fontSize:9,fontWeight:500,color:C.purple500}}>Ad {ad.number}</span>
                      <span style={{fontSize:11,fontWeight:500,color:"var(--color-text-primary)",marginLeft:4}}>{ad.name}</span>
                    </div>
                    <span style={{fontSize:9,fontWeight:500,padding:"1px 6px",borderRadius:3,background:ad.bg==="dark"?C.purple900:C.grayRow,color:ad.bg==="dark"?C.purple100:C.gray}}>{ad.segment}</span>
                  </div>
                </div>
                {expandedAd===ad.number && (
                  <div style={{padding:"0 12px 12px",borderTop:"0.5px solid var(--color-border-tertiary)"}}>
                    <div style={{fontSize:10,fontWeight:500,color:C.purple500,marginTop:8,marginBottom:2}}>Concept</div>
                    <div style={{fontSize:11,color:"var(--color-text-secondary)",lineHeight:1.5,marginBottom:6}}>{ad.concept}</div>
                    <div style={{fontSize:10,fontWeight:500,color:C.purple500,marginBottom:2}}>Visual direction</div>
                    <div style={{fontSize:11,color:"var(--color-text-secondary)",lineHeight:1.5,marginBottom:6}}>{ad.visual}</div>
                    <div style={{fontSize:10,fontWeight:500,color:C.purple500,marginBottom:2}}>CTA</div>
                    <div style={{fontSize:11,color:"var(--color-text-primary)"}}>{ad.cta}</div>
                    <div style={{display:"flex",gap:4,marginTop:6}}>
                      {ad.tags.map((t,i) => <span key={i} style={{fontSize:9,fontWeight:500,padding:"1px 6px",borderRadius:3,background:C.purple100,color:C.purple500}}>{t}</span>)}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <SectionDivider label="Media strategy"/>
          <div style={{fontSize:12,color:"var(--color-text-secondary)",lineHeight:1.8}}>
            Run Ad 10 (Mission) and Ad 02 (Statement) as cold awareness — reach objective. Retarget engagers with product-focused ads (01, 03–06). Use Ad 08 (Expansion) around the multi-subject launch window. Test Ad 04 (Sunday Night) and Ad 05 (The Number) as conversion workhorses.
          </div>
        </div>
      )}

      {/* ─── SOCIAL STRATEGY ─── */}
      {activeSection === "social" && (() => {
        const pillarColors = {
          "Watch This": {bg:C.purple100,color:C.purple500},
          "Why Does This Exist": {bg:C.coralBg,color:C.coral},
          "Teacher Reality": {bg:C.tealBg,color:C.teal},
          "Behind the Scenes": {bg:C.amberBg,color:C.amber},
          "Creator Collab": {bg:C.blueBg,color:C.blue},
        };
        const formatColors = {
          "Screen recording": {bg:C.grayRow,color:C.gray},
          "Tara on camera": {bg:C.pinkBg,color:C.pink},
          "Text on screen": {bg:C.purple50,color:C.purple500},
          "Split screen": {bg:C.blueBg,color:C.blue},
          "Creator on camera": {bg:C.amberBg,color:C.amber},
          "Joey on camera": {bg:C.tealBg,color:C.teal},
          "Trending audio + cuts": {bg:C.coralBg,color:C.coral},
          "POV / meme format": {bg:C.greenBg,color:C.green},
          "Screen rec + voiceover": {bg:C.grayRow,color:C.gray},
          "Duet / stitch": {bg:C.pinkBg,color:C.pink},
          "Carousel / slideshow": {bg:C.purple50,color:C.purple500},
          "Montage": {bg:C.coralBg,color:C.coral},
        };
        const videos = [
          {n:1,week:"Week 1",pillar:"Why Does This Exist",format:"Tara on camera",title:"Teachers deserve better than ChatGPT",hook:"'You pasted a prompt into ChatGPT, got a wall of text, then spent 45 minutes formatting it. Sound familiar?'",desc:"Tara speaks directly to camera. Names the ChatGPT formatting problem. Doesn't pitch the product — just validates the frustration. Ends with: 'There has to be a better way.' Teases without revealing.",duration:"30s",platform:"TikTok first",goal:"Brand voice establishment. Get teachers nodding. No CTA."},
          {n:2,week:"Week 1",pillar:"Teacher Reality",format:"POV / meme format",title:"Sunday night prep starter pack",hook:"'POV: It's 10pm on Sunday and you still haven't made Monday's worksheets'",desc:"Quick-cut montage: open laptop, coffee, scrolling TpT, copying from ChatGPT, reformatting in Word, checking the clock. Universal teacher experience. No product mention — pure relatability.",duration:"20s",platform:"TikTok + IG",goal:"Relatability. Build following through shared experience."},
          {n:3,week:"Week 1",pillar:"Watch This",format:"Screen recording",title:"Making a maths worksheet in 47 seconds",hook:"'Watch me make a differentiated maths worksheet in under a minute'",desc:"Clean screen recording. Type the prompt, hit create, watch the resource appear. Show the differentiation levels. Show it's print-ready. Timer in corner counting up. End on the finished resource.",duration:"45s",platform:"All platforms",goal:"First product reveal. Speed is the hook. Quality is the proof."},
          {n:4,week:"Week 1",pillar:"Behind the Scenes",format:"Joey on camera",title:"Why we built this",hook:"'We're building the AI teaching platform. Here's why.'",desc:"Joey speaks founder story — 30 seconds. Why education tools are broken. Why teachers deserve purpose-built AI. What tutero.ai is. Raw, authentic, not polished. Shows the office/team briefly.",duration:"40s",platform:"All platforms",goal:"Founder credibility. Humanise the brand. Teachers connect with the mission."},
          {n:5,week:"Week 1",pillar:"Why Does This Exist",format:"Text on screen",title:"The tool gap in education",hook:"Text: 'Designers got Canva. Writers got Notion. Teachers got... nothing.'",desc:"Bold text on screen, timed to music. Quick sequence: 'Designers got Canva' (pause) 'Writers got Notion' (pause) 'Teachers got...' (longer pause) '...a Google Drive folder full of PDFs from 2018.' Final card: 'It's time to fix that. tutero.ai'",duration:"25s",platform:"TikTok first",goal:"Category framing. Position tutero.ai as the missing creation tool for teaching."},
          {n:6,week:"Week 2",pillar:"Watch This",format:"Screen recording",title:"Science quiz — 3 difficulty levels, 60 seconds",hook:"'Year 8 photosynthesis quiz. Three difficulty levels. Under 60 seconds. Watch.'",desc:"Screen recording showing the full creation flow for a Science resource. Emphasise the differentiation: Mild, Medium, Spicy appear automatically. Show the curriculum alignment badge. This is the first non-maths demo — signals multi-subject.",duration:"50s",platform:"IG + YT",goal:"Multi-subject tease. Science teachers see themselves for the first time."},
          {n:7,week:"Week 2",pillar:"Teacher Reality",format:"Trending audio + cuts",title:"Things teachers Google at midnight",hook:"Use trending 'search history' audio format",desc:"Screen recording style of fake Google searches: 'free Year 7 science worksheet photosynthesis' → 'differentiated worksheet template' → 'how to make a worksheet faster' → 'AI worksheet generator for teachers' → lands on tutero.ai. Comedic escalation.",duration:"25s",platform:"TikTok",goal:"Relatability + product discovery in one. The search journey IS the funnel."},
          {n:8,week:"Week 2",pillar:"Watch This",format:"Screen recording",title:"English resource — persuasive writing scaffold",hook:"'A persuasive writing scaffold for Year 9. Created in under 2 minutes.'",desc:"Second non-maths subject. Show creating an English resource. Emphasise the structured output — not raw text but a properly scaffolded template with sections, sentence starters, vocabulary support.",duration:"50s",platform:"All platforms",goal:"English teachers now see themselves. Two subjects teased beyond maths."},
          {n:9,week:"Week 2",pillar:"Why Does This Exist",format:"Tara on camera",title:"The TpT problem",hook:"'Hot take: Teachers Pay Teachers is someone else's idea of what your class needs'",desc:"Tara on camera with energy. The argument: pre-made resources are never quite right. You always have to modify them. The cost adds up. And you're still doing the work. Cut to: 'What if you could just... describe what you need and get it?'",duration:"35s",platform:"TikTok + IG",goal:"Position against resource banks. Provocative enough to drive comments."},
          {n:10,week:"Week 2",pillar:"Creator Collab",format:"Creator on camera",title:"Teacher tries AI resource creation for the first time",hook:"'I asked an AI to make my Year 6 History assessment. This is what happened.'",desc:"Teacher creator reacts genuinely to using tutero.ai for the first time. Show their face + screen. Key moment: when the resource appears and they see the quality + formatting. Authentic reaction is everything.",duration:"45s",platform:"All platforms",goal:"Social proof from a real teacher. Their credibility > your marketing."},
          {n:11,week:"Week 3",pillar:"Watch This",format:"Screen recording",title:"History debate scaffold in 90 seconds",hook:"'Making a WW2 debate scaffold for Year 10 in 90 seconds'",desc:"Fourth subject shown. Debate scaffold is an unexpected resource type — most people think AI = worksheets. Show the structured debate format, argument prompts, evidence scaffolding. Expand what teachers think is possible.",duration:"55s",platform:"IG + YT",goal:"Breadth play. History teachers + showcase an unexpected resource type."},
          {n:12,week:"Week 3",pillar:"Behind the Scenes",format:"Joey on camera",title:"We're going multi-subject (and why we waited)",hook:"'We could have launched every subject six months ago. Here's why we didn't.'",desc:"Joey explains the quality-first approach. 'We started with maths because we wanted to get it perfect. Now we're confident enough to open every subject.' Frames the expansion as intentional, not catching up. Builds anticipation for launch.",duration:"40s",platform:"All platforms",goal:"Launch narrative setup. Quality-first framing. Creates anticipation."},
          {n:13,week:"Week 3",pillar:"Teacher Reality",format:"Tara on camera",title:"The 3-versions problem",hook:"'When your class has 3 ability groups and you need 3 different versions of the same worksheet'",desc:"Tara acts out the frustration: open Word, duplicate, modify, re-format, repeat. The punchline: tutero.ai does all three levels in one generation. Show it briefly at the end. Comedy → product.",duration:"30s",platform:"TikTok",goal:"Problem → solution in a relatable comedy format."},
          {n:14,week:"Week 3",pillar:"Watch This",format:"Split screen",title:"ChatGPT vs tutero.ai — same prompt, different results",hook:"'Same prompt. Two tools. Very different results.'",desc:"Split screen: left side types prompt into ChatGPT, right side types same prompt into tutero.ai. Both generate simultaneously. Left: raw text. Right: formatted, differentiated, curriculum-aligned resource. Let the comparison speak for itself. No voiceover needed.",duration:"40s",platform:"All platforms",goal:"Competitive positioning through demonstration, not claims."},
          {n:15,week:"Week 3",pillar:"Creator Collab",format:"Creator on camera",title:"A Science teacher tries tutero.ai",hook:"'I teach Year 9 Science. Someone told me to try this AI tool. Let's see.'",desc:"Science teacher creator makes a resource for their actual upcoming class. Key: they use it for real — not a staged demo. Show them choosing the topic, generating, then reacting to the output quality. End with them saying whether they'd actually use it.",duration:"50s",platform:"All platforms",goal:"Subject-specific credibility. Science teachers trust a Science teacher."},
          {n:16,week:"Week 4",pillar:"Why Does This Exist",format:"Text on screen",title:"Teaching is a creative profession",hook:"Text: 'Teaching is one of the most creative professions on earth.'",desc:"Bold text sequence: 'Teaching is one of the most creative professions on earth.' → 'So why are the tools so... administrative?' → 'Every other creative profession got a purpose-built tool.' → 'Graphic designers got Canva. Video editors got CapCut.' → 'Teachers are still copying worksheets from Google Drive.' → 'That changes now.' → tutero.ai",duration:"30s",platform:"TikTok",goal:"Category positioning. Brand anthem energy adapted for social."},
          {n:17,week:"Week 4",pillar:"Watch This",format:"Screen recording",title:"Escape room in 2 minutes (yes, really)",hook:"'An escape room activity. For revision week. Created in 2 minutes. I'm not kidding.'",desc:"The most surprising resource type. Show creating an escape room — puzzles, clues, structured format. Teachers don't expect AI can do this. The reveal of the finished output should feel genuinely impressive. Hold on the final result for 5+ seconds.",duration:"55s",platform:"All platforms",goal:"Expand perceived value dramatically. 'Wait, it can do THAT?' moment."},
          {n:18,week:"Week 4",pillar:"Behind the Scenes",format:"Tara on camera",title:"A day at tutero.ai",hook:"'What it's actually like working at an AI education startup'",desc:"Casual behind-the-scenes: the team, the office (or remote setup), a standup meeting, Tara making content, someone testing a new feature. Humanises the brand. Teachers see real people building this for them. Light, authentic, no corporate energy.",duration:"40s",platform:"TikTok + IG",goal:"Brand affinity through transparency. Teachers root for the team."},
          {n:19,week:"Week 4",pillar:"Watch This",format:"Screen recording",title:"5 subjects, 5 resources, 5 minutes",hook:"'Maths. Science. English. History. Geography. Five resources in five minutes.'",desc:"Rapid-fire montage: create one resource per subject, quick cuts between them. Show the diversity — worksheet, quiz, scaffold, assessment, vocabulary builder. Each resource is a different type AND different subject. This is the pre-launch breadth reveal.",duration:"60s",platform:"IG + YT",goal:"The definitive multi-subject proof video. This is the one you pin to your profile."},
          {n:20,week:"Week 4",pillar:"Why Does This Exist",format:"Joey on camera",title:"Something big is coming",hook:"'We've been building something for the last year. It's almost ready.'",desc:"Joey teaser for the official launch. Brief: we started with maths, we've spent months expanding, and very soon tutero.ai will work for every subject you teach. Direct energy, founder confidence. 'Follow to be the first to know.' Ends with a date or 'coming soon'.",duration:"30s",platform:"All platforms",goal:"Launch anticipation. Convert followers into people waiting for the announcement."},
          {n:21,week:"Week 5",pillar:"Watch This",format:"Screen recording",title:"It's here. Every subject. Free.",hook:"'tutero.ai now works for every subject. Watch.'",desc:"THE launch video. Rapid montage creating resources across 6+ subjects — Maths, Science, English, History, Geography, Languages. Each appears in seconds. End card: 'Every subject. Every resource type. Free.' Pin to all profiles. Boost with paid.",duration:"60s",platform:"All platforms",goal:"Launch announcement. Pin everywhere. Boost with ad spend."},
          {n:22,week:"Week 5",pillar:"Why Does This Exist",format:"Tara on camera",title:"We just launched every subject",hook:"'So we just did something pretty big...'",desc:"Tara announces the launch conversationally. Genuine excitement, not scripted. Shows a few resources across subjects. Clear CTA: 'Link in bio. It's free. Go make something.'",duration:"40s",platform:"TikTok + IG",goal:"Personal launch announcement. Tara's audience hears it from her."},
          {n:23,week:"Week 5",pillar:"Watch This",format:"Screen recording",title:"Geography resource in 60 seconds",hook:"'Geography teachers — this one's for you'",desc:"First dedicated Geography demo. Subject callout in the hook targets Geography teachers directly. Show curriculum alignment for their specific standards.",duration:"45s",platform:"All platforms",goal:"Subject-specific acquisition. Geography teachers share to their networks."},
          {n:24,week:"Week 5",pillar:"Creator Collab",format:"Creator on camera",title:"English teacher reacts to tutero.ai",hook:"'An AI tool just made a Year 10 essay scaffold better than most on TpT'",desc:"English teacher creator uses tutero.ai for real planning. Focus on scaffold quality — pedagogically strong, not just AI-generated. Professional endorsement is the proof.",duration:"50s",platform:"All platforms",goal:"English teacher social proof for launch week."},
          {n:25,week:"Week 5",pillar:"Teacher Reality",format:"POV / meme format",title:"When you find out it's free",hook:"POV: discovering the pricing after using the product",desc:"Comedy: teacher uses product, loves it, checks pricing expecting paywall... 'Free for every teacher.' Exaggerated reaction. Every teacher expects good tools to cost money — this one doesn't.",duration:"20s",platform:"TikTok",goal:"Pricing as the message. Free = shareable. Remove the objection."},
          {n:26,week:"Week 6",pillar:"Watch This",format:"Screen recording",title:"Languages vocab builder — Spanish Year 7",hook:"'Spanish vocabulary builder. Under a minute.'",desc:"Languages demo: word lists, definitions, practice exercises, all formatted. Languages teachers are underserved by AI tools — this fills a real gap.",duration:"45s",platform:"All platforms",goal:"Languages teacher audience. Show them they're not forgotten."},
          {n:27,week:"Week 6",pillar:"Why Does This Exist",format:"Tara on camera",title:"The differentiation tax",hook:"'Every teacher knows differentiation matters. Nobody talks about the time cost.'",desc:"The hidden cost: 3 versions of everything, manual difficulty adjustment, reformatting per group. Argument: differentiation shouldn't be a tax on time. Tutero does it in one click.",duration:"35s",platform:"TikTok + IG",goal:"Name a pain point. Position differentiation as a core feature."},
          {n:28,week:"Week 6",pillar:"Watch This",format:"Screen recording",title:"PE lesson plan in 90 seconds",hook:"'Yes, we even do PE. Watch.'",desc:"Unexpected subject. PE teachers rarely get AI tools. Show lesson plan with activities, equipment lists, safety notes. 'Yes, even PE' makes breadth feel complete.",duration:"50s",platform:"All platforms",goal:"Surprise factor. Proves 'every subject' claim with the subject nobody expects."},
          {n:29,week:"Week 6",pillar:"Creator Collab",format:"Creator on camera",title:"A History teacher's honest review",hook:"'I've used tutero.ai for a week. Here's my honest take.'",desc:"Week-long review. What worked, what surprised them. Include one constructive note — makes the positive feedback credible. Real > perfect.",duration:"55s",platform:"All platforms",goal:"Honest review builds trust. Teachers trust nuance over hype."},
          {n:30,week:"Week 6",pillar:"Watch This",format:"Screen rec + voiceover",title:"Making next week's resources in one sitting",hook:"'All of next week's resources. Right now. Let's time it.'",desc:"Sped-up session creating 5 resources for a full week. Timer running. Variety: lesson, worksheet, quiz, activity, assessment. End with total time. The 'life with tutero' vision.",duration:"60s",platform:"IG + YT",goal:"Shift from one-resource demos to workflow transformation."},
          {n:31,week:"Week 7",pillar:"Watch This",format:"Screen recording",title:"Edit with AI — adjust difficulty in one sentence",hook:"'Watch me change the difficulty with one sentence'",desc:"Feature demo: create resource, then Edit with AI — 'make harder', 'simplify for ELL', 'add worked example'. Resource transforms in real-time. Editing IS the co-pilot moment.",duration:"45s",platform:"All platforms",goal:"Demonstrate depth. Edit with AI is the feature that creates retention."},
          {n:32,week:"Week 7",pillar:"Why Does This Exist",format:"Text on screen",title:"The real cost of 'free' resources",hook:"Text: 'Free worksheets from Google aren't free.'",desc:"'Free worksheets aren't free.' → '20 min finding one' → '15 min adapting' → '10 min reformatting' → '45 minutes for something still not right.' → 'Your time has value.' → tutero.ai",duration:"25s",platform:"TikTok",goal:"Reframe cost of 'free' resources. Time is the real price."},
          {n:33,week:"Week 7",pillar:"Teacher Reality",format:"Trending audio + cuts",title:"Expectation vs reality: AI for teaching",hook:"Trending expectation/reality format",desc:"Expectation: AI creates perfect plans (sci-fi hologram). Reality: ChatGPT wall of text. Plot twist: tutero.ai formatted output. Three-part comedic reveal.",duration:"25s",platform:"TikTok",goal:"Comedy that naturally introduces the product as the 'plot twist'."},
          {n:34,week:"Week 7",pillar:"Watch This",format:"Screen recording",title:"Assessment + auto-generated marking guide",hook:"'The marking guide writes itself. Watch.'",desc:"Create assessment, show auto-generated marking guide: rubric, expected answers, marking criteria. Feature teachers didn't know they needed.",duration:"50s",platform:"All platforms",goal:"Feature discovery. Assessment users learn about marking guides."},
          {n:35,week:"Week 7",pillar:"Behind the Scenes",format:"Joey on camera",title:"What teachers are telling us",hook:"'We read every piece of feedback. Here's what teachers are saying.'",desc:"Joey shares real anonymised feedback — surprise moments, feature requests. Transparent, grateful. Shows the team listens. 'Keep telling us. We're building this for you.'",duration:"40s",platform:"All platforms",goal:"Social proof via founder. Community feeling. Teachers feel heard."},
          {n:36,week:"Week 8",pillar:"Watch This",format:"Screen recording",title:"IEP documentation in 3 minutes",hook:"'IEP documentation. Done in 3 minutes.'",desc:"Admin use case: individualised goals, accommodations, progress notes. The admin work teachers hate, made fast and structured. Quality-of-life improvement.",duration:"55s",platform:"IG + YT",goal:"Admin use case. Not just teaching resources — the full workflow."},
          {n:37,week:"Week 8",pillar:"Creator Collab",format:"Creator on camera",title:"Primary teacher's 3 favourite weekly resources",hook:"'I teach Year 2. Here are the 3 resources I make every week.'",desc:"Primary/elementary teacher weekly workflow: differentiated worksheet, vocabulary activity, parent letter. Younger year levels underrepresented — shows it works for them too.",duration:"50s",platform:"All platforms",goal:"Primary school audience expansion. Most demos skew older."},
          {n:38,week:"Week 8",pillar:"Why Does This Exist",format:"Tara on camera",title:"AI won't replace teachers (but it should replace this)",hook:"'AI isn't replacing teachers. But it should replace...'",desc:"List: Sunday formatting, TpT scrolling, manual differentiation, typing learning objectives by hand. Reframes AI anxiety into empowerment. Addresses the elephant in the room.",duration:"35s",platform:"TikTok + IG",goal:"Address AI anxiety. Position as empowerment, not replacement."},
          {n:39,week:"Week 8",pillar:"Watch This",format:"Split screen",title:"Before and after: my weekly prep",hook:"'My prep before tutero.ai vs after'",desc:"Before: TpT scrolling, Word formatting, late nights. After: describe, create, done. Same resources, fraction of the time. Transformation is the story.",duration:"40s",platform:"All platforms",goal:"Lifestyle transformation. Not a tool demo — a workflow shift."},
          {n:40,week:"Week 8",pillar:"Teacher Reality",format:"POV / meme format",title:"When a colleague asks about your resources",hook:"POV: staffroom compliment on your worksheets",desc:"Colleague compliments resources, asks source. Casual AI mention. Mind blown. Tag-a-colleague format drives shares.",duration:"20s",platform:"TikTok",goal:"Staffroom word-of-mouth content. Designed for 'this is us' shares."},
          {n:41,week:"Week 9",pillar:"Watch This",format:"Screen recording",title:"Art lesson plan with structured activities",hook:"'Art teachers. Yes, this works for you too.'",desc:"Art/Design demo: structured activities, material lists, learning objectives, assessment criteria. Creative subjects get useful AI tools too.",duration:"50s",platform:"All platforms",goal:"Creative subject expansion. Art teachers are highly social-media-engaged."},
          {n:42,week:"Week 9",pillar:"Why Does This Exist",format:"Text on screen",title:"1,000 teachers can't be wrong",hook:"Text: 'In the first month...'",desc:"Milestone celebration with real numbers: sign-ups, resources created, subjects, countries, average time to first resource. Data as storytelling. 'Thank you. We're just getting started.'",duration:"30s",platform:"All platforms",goal:"Social proof through data. Milestone content drives FOMO."},
          {n:43,week:"Week 9",pillar:"Creator Collab",format:"Creator on camera",title:"Maths power user shares hidden features",hook:"'Three things most people miss in tutero.ai'",desc:"Power-user shares non-obvious features. Advanced differentiation, editing tricks, combos. Retention content — existing users go deeper. New users see the depth.",duration:"55s",platform:"IG + YT",goal:"Depth discovery. Reduces churn by showing hidden value."},
          {n:44,week:"Week 9",pillar:"Behind the Scenes",format:"Tara on camera",title:"How we make these videos",hook:"'People ask how we make our content. Here's the process.'",desc:"Meta content: setup, screen recording workflow, editing. Humanises brand while showing the product. Teacher-creators in the audience love process content.",duration:"40s",platform:"TikTok + IG",goal:"Meta engagement. Process content builds creator community."},
          {n:45,week:"Week 9",pillar:"Watch This",format:"Screen rec + voiceover",title:"Resource types you didn't know existed",hook:"'Escape rooms. Debate scaffolds. Vocab games. All from one tool.'",desc:"Rapid showcase of unexpected formats — escape rooms, debate scaffolds, creative writing scaffolds, lab reports, rubrics. 5 seconds each. Expand perceived value.",duration:"50s",platform:"All platforms",goal:"Value expansion. Most users only know worksheets — show the range."},
          {n:46,week:"Week 10",pillar:"Watch This",format:"Screen recording",title:"Music lesson plan — rhythm and notation",hook:"'Music teachers. Yes, this works for you too.'",desc:"Music demo: lesson plan with structured activities, notation references, assessment. One of the last 'surprise' subjects to unlock a new audience.",duration:"45s",platform:"All platforms",goal:"Music teacher audience. Continue subject-specific expansion."},
          {n:47,week:"Week 10",pillar:"Why Does This Exist",format:"Joey on camera",title:"The vision: every teacher, free",hook:"'Here's what we're actually building and why it matters.'",desc:"Joey articulates the bigger vision: every teacher globally, professional-grade AI tools, free. A mission statement that sets up the launch event.",duration:"45s",platform:"All platforms",goal:"Vision content. Pre-launch event narrative."},
          {n:48,week:"Week 10",pillar:"Creator Collab",format:"Creator on camera",title:"How I use tutero.ai every single day",hook:"'This is part of my daily routine now.'",desc:"Creator shows actual daily workflow: morning check, create during planning period, print before class. Real integration. Ultimate product-market fit video.",duration:"55s",platform:"All platforms",goal:"Daily use proof. 'I can't teach without this' territory."},
          {n:49,week:"Week 10",pillar:"Teacher Reality",format:"Trending audio + cuts",title:"Teacher tool evolution",hook:"Trending 'evolution' or 'glow-up' format",desc:"Evolution: handwritten worksheets (90s) → photocopies (2000s) → TpT (2010s) → ChatGPT (2023) → tutero.ai (now). Each era gets a beat. Punchline: we finally got a tool built for us.",duration:"25s",platform:"TikTok",goal:"Category positioning through humour. Frames tutero.ai as inevitable."},
          {n:50,week:"Week 10",pillar:"Watch This",format:"Montage",title:"50 resources. Every subject. One session.",hook:"'50 resources across every subject. Here's what happened.'",desc:"Capstone video. Rapid-fire 50 resources, every subject and type. Each flashes 1–2 seconds. Volume and variety IS the statement. End: 'Every resource. Every subject. Free. Join us at [launch event].'",duration:"60s",platform:"All platforms",goal:"Crescendo before launch event. Volume as proof. Links to event sign-up."},
        ];
        const weekFilter = ["All","Week 1","Week 2","Week 3","Week 4","Week 5","Week 6","Week 7","Week 8","Week 9","Week 10"];
        const phaseFilter = ["All","Pre-launch","Post-launch"];
        const pillarFilter = ["All","Watch This","Why Does This Exist","Teacher Reality","Behind the Scenes","Creator Collab"];
        const filteredVideos = videos.filter(v => {
          const weekMatch = weekF==="All"||v.week===weekF;
          const pillarMatch = pillarF==="All"||v.pillar===pillarF;
          return weekMatch && pillarMatch;
        });

        return (
        <div>
          <SectionDivider label="Channels & accounts"/>
          <InfoRow label="Account">Tutero-Teachers (schools-focused)</InfoRow>
          <InfoRow label="Platforms">TikTok, Instagram Reels, YouTube Shorts</InfoRow>
          <InfoRow label="Cadence">5 videos per week (Mon–Fri)</InfoRow>
          <InfoRow label="Lead">Tara (Social Media Lead) with Joey directing strategy</InfoRow>
          <InfoRow label="Phase">Pre-launch — building anticipation before multi-subject goes live</InfoRow>

          <SectionDivider label="Content pillars"/>
          <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:16}}>
            {Object.entries(pillarColors).map(([name,{bg,color}]) => (
              <div key={name} style={{display:"flex",alignItems:"center",gap:6,fontSize:11,fontWeight:500,color,background:bg,padding:"4px 10px",borderRadius:6}}>
                <div style={{width:8,height:8,borderRadius:2,background:color,opacity:0.6}}></div>
                {name}
              </div>
            ))}
          </div>

          <SectionDivider label="50-video content roadmap — 10 weeks"/>
          <div style={{fontSize:13,color:"var(--color-text-secondary)",lineHeight:1.7,marginBottom:8}}>
            Weeks 1–4 (pre-launch): build the brand voice, tease multi-subject, create anticipation. Weeks 5–10 (post-launch): announce, prove breadth across subjects, deepen feature awareness, build to launch event.
          </div>
          <div style={{display:"flex",gap:8,marginBottom:8}}>
            <div style={{fontSize:10,fontWeight:500,padding:"3px 10px",borderRadius:4,background:C.purple100,color:C.purple500}}>Videos 1–20: Pre-launch (Apr 1–24)</div>
            <div style={{fontSize:10,fontWeight:500,padding:"3px 10px",borderRadius:4,background:C.tealBg,color:C.teal}}>Videos 21–50: Post-launch (Apr 27 – Jun 5)</div>
          </div>

          {/* Filters */}
          <div style={{display:"flex",gap:12,marginBottom:16,flexWrap:"wrap"}}>
            <div style={{display:"flex",gap:3,alignItems:"center",flexWrap:"wrap"}}>
              <span style={{fontSize:10,fontWeight:500,color:C.purple500,marginRight:2}}>Week</span>
              {weekFilter.map(w => <Pill key={w} small active={weekF===w} onClick={() => setWeekF(w)}>{w==="All"?"All":w.replace("Week ","W")}</Pill>)}
            </div>
            <div style={{display:"flex",gap:3,alignItems:"center",flexWrap:"wrap"}}>
              <span style={{fontSize:10,fontWeight:500,color:C.purple500,marginRight:2}}>Pillar</span>
              {pillarFilter.map(p => <Pill key={p} small active={pillarF===p} onClick={() => setPillarF(p)}>{p==="All"?"All":p.length>14?p.split(" ").slice(0,2).join(" "):p}</Pill>)}
            </div>
          </div>

          {/* Video cards */}
          <div style={{display:"flex",flexDirection:"column",gap:4}}>
            {filteredVideos.map((v,idx) => {
              const pc = pillarColors[v.pillar] || {bg:C.grayRow,color:C.gray};
              const fc = formatColors[v.format] || {bg:C.grayRow,color:C.gray};
              const isExpanded = expandedVideo === v.n;
              const isPhaseBreak = v.n === 21 && weekF === "All" && pillarF === "All";
              const prevVideo = idx > 0 ? filteredVideos[idx-1] : null;
              const showWeekLabel = weekF === "All" && (!prevVideo || prevVideo.week !== v.week);
              return (
                <div key={v.n}>
                  {isPhaseBreak && (
                    <div style={{display:"flex",alignItems:"center",gap:10,margin:"16px 0 8px"}}>
                      <div style={{fontSize:10,letterSpacing:"0.1em",textTransform:"uppercase",fontWeight:500,color:C.teal,whiteSpace:"nowrap"}}>Post-launch</div>
                      <div style={{flex:1,height:0.5,background:C.tealBg}}></div>
                    </div>
                  )}
                  {showWeekLabel && !isPhaseBreak && v.n !== 1 && (
                    <div style={{fontSize:10,fontWeight:500,color:C.grayLight,marginTop:8,marginBottom:4}}>{v.week}</div>
                  )}
                  {v.n === 1 && weekF === "All" && pillarF === "All" && (
                    <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>
                      <div style={{fontSize:10,letterSpacing:"0.1em",textTransform:"uppercase",fontWeight:500,color:C.purple500,whiteSpace:"nowrap"}}>Pre-launch</div>
                      <div style={{flex:1,height:0.5,background:C.purple100}}></div>
                    </div>
                  )}
                <div key={v.n} onClick={() => setExpandedVideo(isExpanded?null:v.n)} style={{background:"var(--color-background-primary)",borderRadius:10,border:"0.5px solid var(--color-border-tertiary)",overflow:"hidden",cursor:"pointer",transition:"all 0.15s"}}>
                  {/* Compact row */}
                  <div style={{padding:"10px 14px",display:"flex",alignItems:"center",gap:10}}>
                    <div style={{width:28,height:28,borderRadius:6,background:pc.bg,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                      <span style={{fontSize:12,fontWeight:500,color:pc.color}}>{v.n}</span>
                    </div>
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{fontSize:13,fontWeight:500,color:"var(--color-text-primary)",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{v.title}</div>
                      <div style={{display:"flex",gap:4,marginTop:3,flexWrap:"wrap"}}>
                        <span style={{fontSize:9,fontWeight:500,padding:"1px 6px",borderRadius:3,background:pc.bg,color:pc.color}}>{v.pillar}</span>
                        <span style={{fontSize:9,fontWeight:500,padding:"1px 6px",borderRadius:3,background:fc.bg,color:fc.color}}>{v.format}</span>
                        <span style={{fontSize:9,fontWeight:500,padding:"1px 6px",borderRadius:3,background:C.grayRow,color:C.gray}}>{v.duration}</span>
                      </div>
                    </div>
                    <div style={{fontSize:10,fontWeight:500,color:C.grayLight,flexShrink:0}}>{v.week}</div>
                    <div style={{fontSize:14,color:C.grayLight,flexShrink:0,transition:"transform 0.15s",transform:isExpanded?"rotate(180deg)":"rotate(0)"}}>&#9662;</div>
                  </div>
                  {/* Expanded detail */}
                  {isExpanded && (
                    <div style={{padding:"0 14px 14px",borderTop:"0.5px solid var(--color-border-tertiary)"}}>
                      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginTop:10}}>
                        <div>
                          <div style={{fontSize:10,fontWeight:500,color:C.purple500,marginBottom:3}}>Hook (first 2 seconds)</div>
                          <div style={{fontSize:12,color:"var(--color-text-primary)",lineHeight:1.5,fontStyle:"italic"}}>{v.hook}</div>
                        </div>
                        <div>
                          <div style={{fontSize:10,fontWeight:500,color:C.purple500,marginBottom:3}}>Goal</div>
                          <div style={{fontSize:12,color:"var(--color-text-secondary)",lineHeight:1.5}}>{v.goal}</div>
                        </div>
                      </div>
                      <div style={{marginTop:10}}>
                        <div style={{fontSize:10,fontWeight:500,color:C.purple500,marginBottom:3}}>Full brief</div>
                        <div style={{fontSize:12,color:"var(--color-text-secondary)",lineHeight:1.7}}>{v.desc}</div>
                      </div>
                      <div style={{display:"flex",gap:8,marginTop:8,flexWrap:"wrap"}}>
                        <span style={{fontSize:10,color:C.gray}}>Platform: <span style={{fontWeight:500,color:"var(--color-text-primary)"}}>{v.platform}</span></span>
                        <span style={{fontSize:10,color:C.gray}}>Duration: <span style={{fontWeight:500,color:"var(--color-text-primary)"}}>{v.duration}</span></span>
                      </div>
                    </div>
                  )}
                </div>
                </div>
              );
            })}
          </div>

          <SectionDivider label="Week-by-week narrative arc"/>
          {[
            {w:"Week 1",t:"Establish the voice",phase:"pre",d:"Introduce brand personality — provocative takes, relatable content, first product demo (maths only), founder story. Audience: 'These people get teaching.'"},
            {w:"Week 2",t:"Tease multi-subject",phase:"pre",d:"First Science and English demos drop. Creator collab provides social proof. TpT hot take. Audience: 'Wait — this works for my subject?'"},
            {w:"Week 3",t:"Expand and prove",phase:"pre",d:"History demo, ChatGPT split-screen comparison, second creator collab. Joey explains the multi-subject strategy. Audience: 'This is the real deal.'"},
            {w:"Week 4",t:"Build to launch",phase:"pre",d:"5 subjects in 5 minutes, escape room demo, category positioning, launch teaser. Audience: 'I need to be ready when this drops.'"},
            {w:"Week 5",t:"THE LAUNCH",phase:"post",d:"Launch announcement video (pin everywhere), Tara's personal announcement, first Geography demo, English creator collab, 'it's free' comedy. Go heavy on reach."},
            {w:"Week 6",t:"Subject blitz",phase:"post",d:"Languages, PE demos — hit the subjects nobody expects. Differentiation feature focus. Creator honest review. Full-week prep workflow video. Breadth is the theme."},
            {w:"Week 7",t:"Features + depth",phase:"post",d:"Edit with AI demo, marking guides, real cost of 'free' resources. Move from 'what it makes' to 'how it thinks'. Show the product is deep, not just fast."},
            {w:"Week 8",t:"Use cases + community",phase:"post",d:"IEP documentation, primary school workflow, AI anxiety reframe, before/after prep. Expand who sees themselves in the product — younger grades, admin tasks, workflow change."},
            {w:"Week 9",t:"Momentum + retention",phase:"post",d:"Art demo, milestone data, power-user hidden features, meta content process, unexpected resource types. Deepen existing users while still acquiring new."},
            {w:"Week 10",t:"Build to launch event",phase:"post",d:"Music demo, Joey vision statement, daily-use creator, tool evolution meme, 50-resource capstone. Everything points toward the launch event sign-up."},
          ].map((w,i) => (
            <div key={i} style={{background:"var(--color-background-secondary)",borderRadius:10,padding:14,marginBottom:6,border:"0.5px solid var(--color-border-tertiary)",borderLeft:`3px solid ${w.phase==="pre"?C.purple500:C.teal}`,borderRadius:0}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",marginBottom:3}}>
                <div style={{display:"flex",gap:6,alignItems:"baseline"}}>
                  <span style={{fontSize:10,fontWeight:500,color:w.phase==="pre"?C.purple500:C.teal}}>{w.w}</span>
                  <span style={{fontSize:13,fontWeight:500,color:"var(--color-text-primary)"}}>{w.t}</span>
                </div>
                <span style={{fontSize:9,fontWeight:500,padding:"1px 6px",borderRadius:3,background:w.phase==="pre"?C.purple100:C.tealBg,color:w.phase==="pre"?C.purple500:C.teal}}>{w.phase==="pre"?"Pre-launch":"Post-launch"}</span>
              </div>
              <div style={{fontSize:12,color:"var(--color-text-secondary)",lineHeight:1.6}}>{w.d}</div>
            </div>
          ))}

          <SectionDivider label="Platform distribution"/>
          <InfoRow label="TikTok">Pillar 2 provocative takes + Pillar 3 relatable content. Personality and opinion first.</InfoRow>
          <InfoRow label="IG Reels">Pillar 1 product demos + polished Pillar 3. Visual quality matters most here.</InfoRow>
          <InfoRow label="YT Shorts">Pillar 1 with slightly longer demos. YouTube tolerates more explanation and detail.</InfoRow>
          <InfoRow label="Cross-posting">All Watch This videos go to all 3 platforms. Takes/reality content go TikTok first, then adapt. Creator collabs go everywhere.</InfoRow>

          <SectionDivider label="Production notes"/>
          <div style={{fontSize:12,color:"var(--color-text-secondary)",lineHeight:1.8}}>
            Screen recordings: use clean desktop, large cursor, product in focus. No browser chrome. Timer overlay for speed demos. Hold on finished resource for 3–5 seconds at end. Tara on camera: natural lighting, clean background, conversational energy — not presenter energy. Joey on camera: raw, authentic, slightly informal. Creator collabs: send brief but let them react naturally — authenticity is everything.
          </div>
        </div>
        );
      })()}

      {/* Footer */}
      <div style={{marginTop:32,paddingTop:12,borderTop:"0.5px solid var(--color-border-tertiary)",display:"flex",justifyContent:"space-between",fontSize:11,color:"var(--color-text-tertiary)"}}>
        <span>tutero.ai — confidential</span>
        <span>March 2026</span>
      </div>
    </div>
  );
}
