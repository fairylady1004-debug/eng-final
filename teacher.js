// 선생님 클래스룸 정리본 (WDWW A.pdf — Why Do We Work? 본문 정리)
PASSAGES.A.teacher = {
 topic:'What makes work meaningful?',
 flow:[
  ['문제 제기','많은 사람들이 인생의 상당 부분을 일하며 보내지만, 자신의 일에 만족하거나 몰입하지 못함.'],
  ['기존의 노동관','Adam Smith는 인간이 본질적으로 게으르며, 돈과 통제를 통해 일을 하도록 동기를 부여해야 한다고 생각함.'],
  ['기존 관점의 문제','사람들을 지나치게 통제하고 업무 성과만 측정하면 오히려 일에 대한 흥미와 자율성을 잃게 됨.'],
  ['사람들이 원하는 것','사람들은 돈뿐만 아니라 의미(meaning), 성장(growth), 자율성(autonomy), 인정(recognition)을 원함.'],
  ['사례','시험 점수만으로 평가받는 교사는 학생들의 진정한 이해보다 시험 대비에 집중하게 되고, 교육의 본래 의미를 잃을 수 있음.'],
  ['결론','단순히 어떤 직업을 가질 것인지가 아니라, 어떤 일을 어떤 환경에서 하고 싶은지 고민해야 함.']
 ],
 idea:'People want more than money from work. They want meaningful work that provides a sense of purpose, growth, autonomy, and recognition.'
};
PASSAGES.B.teacher = {
 topic:'Does every job contribute something meaningful to society?',
 flow:[
  ['문제 제기','기술 발전으로 노동 시간이 줄어들 것이라는 Keynes의 예측과 달리, 현대인들은 여전히 많은 시간을 일하며 보냄.'],
  ['일자리의 유형 변화','자동화로 제조업과 농업 분야의 일자리는 줄어들었지만, 사무·관리·행정직 등의 일자리가 크게 증가함.'],
  ['불필요한 일자리의 정의 및 유형','실제로 필요하지 않거나 실질적인 성과 없이 단순히 바쁘게 보이기 위해 존재하는 일자리. Flunkies, Box tickers, Taskmasters 등 세 가지 유형을 제시함.'],
  ['문제점','일의 목적과 의미를 잃게 만들어 사람들에게 무력감, 냉소, 심리적 고통을 유발함.'],
  ['사회적 모순','사회에 실질적으로 기여하는 교사, 간호사, 농업 종사자, 환경미화원 등은 오히려 낮은 임금과 사회적 평가를 받는 경우가 많음.'],
  ['결론','직업을 선택할 때 흥미, 능력, 급여뿐 아니라 그 일이 사회에 실제로 필요한지도 고민해야 함.']
 ],
 idea:'Work should have a real purpose and contribute something meaningful to society, rather than simply keep people busy.'
};

QUESTIONS.push(
{id:'A-tm1',p:'A',type:'topic',src:['A3.2','A5.3'],opts:['What makes work meaningful?','Why are people naturally lazy?','How can managers control workers better?','Why do retirees stop working?','How are standardized tests designed?'],a:0,exp:`선생님 정리본의 Main Topic 그대로: "What makes work meaningful?" — 사람들이 일에서 원하는 것(의미·성장·자율성·인정)과 '어떤 일을 어떤 조건에서'가 핵심이에요.`},
{id:'A-tm2',p:'A',type:'claim',src:['A3.1','A3.2'],k:'다음 글의 요지(Main idea)로 가장 적절한 것은?',e:'Which best states the main idea of the passage?',opts:['People want more than money from work; they want meaningful work that provides a sense of purpose, growth, autonomy, and recognition.','People work only for money, so higher salaries are the key to engagement.','Workers perform better when they are tightly monitored.','Retirees and wealthy people should stop working.','Job titles tell us everything about whether work will be meaningful.'],a:0,exp:`선생님 정리본 Main idea 문장 그대로예요. ② 돈이 유일한 이유라면 부자는 일을 그만둬야 하지만 그렇지 않다 ③ 스미스의 관점(반박 대상) ⑤ 직업명은 거의 아무것도 알려 주지 않는다.`},
{id:'A-tm3',p:'A',type:'fill',q:'[선생님 정리본 Main idea] People want more than money from work. They want meaningful work that provides a sense of p______, g______, a______, and r______. (네 단어)',ans:['purpose growth autonomy recognition','purpose, growth, autonomy, recognition','purpose growth autonomy and recognition'],exp:'purpose(목적) · growth(성장) · autonomy(자율성) · recognition(인정). 본문에서는 "what they do matters"가 의미/목적에 해당해요.'},
{id:'A-tm4',p:'A',type:'fill',q:'[선생님 정리본 흐름] 문제 제기 → 기존의 노동관(Adam Smith) → 기존 관점의 문제 → 사람들이 원하는 것 → (    ) → 결론',opts:['사례 — 시험 점수로만 평가받는 교사','사례 — 돈을 많이 버는 의사','반론 — 사람은 본래 게으르다','통계 — 2014년 설문 조사'],a:'사례 — 시험 점수로만 평가받는 교사',exp:'정리본 5번: 시험 점수만으로 평가받는 교사는 시험 대비에 집중하게 되어 교육의 본래 의미를 잃을 수 있음 (A Teacher’s Frustration).'},
{id:'B-tm1',p:'B',type:'topic',src:['B3.1','B5.2'],opts:['Does every job contribute something meaningful to society?','How did automation create more farming jobs?','Why are office jobs always paid less?','How can workers look busier at work?','Why was Keynes right about the 15-hour week?'],a:0,exp:`선생님 정리본의 Main Topic 그대로: "Does every job contribute something meaningful to society?" — 무의미한 일자리와 '이 일이 꼭 있어야 하나'라는 질문이 핵심이에요.`},
{id:'B-tm2',p:'B',type:'claim',src:['B5.2','B5.3'],k:'다음 글의 요지(Main idea)로 가장 적절한 것은?',e:'Which best states the main idea of the passage?',opts:['Work should have a real purpose and contribute something meaningful to society, rather than simply keep people busy.','Technology has successfully reduced our working hours.','Well-paid office jobs are the most meaningful jobs in society.','People should choose jobs based only on interest and salary.','Pointless jobs are easy to recognize from the outside.'],a:0,exp:`선생님 정리본 Main idea 문장 그대로예요. ② 근무 시간은 줄지 않았다 ③ 좋은 보수의 무의미한 일 ④ 흥미·급여뿐 아니라 필요한지도 물어야 ⑤ not always obvious.`},
{id:'B-tm3',p:'B',type:'fill',q:'[선생님 정리본 Main idea] Work should have a real p______ and contribute something m______ to society, rather than simply keep people b______. (세 단어)',ans:['purpose meaningful busy','purpose, meaningful, busy'],exp:'purpose(목적) / meaningful(의미 있는) / busy(바쁜). rather than simply keep people busy = 그저 사람들을 바쁘게 하는 것이 아니라.'},
{id:'B-tm4',p:'B',type:'fill',q:'[선생님 정리본 흐름] 불필요한 일자리의 문제점: 일의 목적과 의미를 잃게 만들어 사람들에게 (    )을 유발함.',opts:['무력감, 냉소, 심리적 고통','높은 임금과 승진','더 많은 자유 시간','강한 성취감'],a:'무력감, 냉소, 심리적 고통',exp:'본문: "People become depressed, cynical, and disengaged. They feel ... useless." (The Moral Injury of Pointless Work)'},
{id:'B-tm5',p:'B',type:'fill',q:'[선생님 정리본 흐름] 사회적 모순: 사회에 실질적으로 기여하는 사람들(교사, 간호사, 농업 종사자, 환경미화원)은 오히려 (    ) 경우가 많음.',opts:['낮은 임금과 사회적 평가를 받는','가장 높은 임금을 받는','일을 가장 적게 하는','무의미한 일을 하는'],a:'낮은 임금과 사회적 평가를 받는',exp:'본문: "the jobs that do obviously matter — nurses, teachers, farmworkers, sanitation workers, carers — are often precisely the jobs that are paid the least and respected the least." — 심하게 뒤바뀐(deeply inverted) 구조.'}
);
