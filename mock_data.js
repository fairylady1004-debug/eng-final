// 모의 기말고사 3회분 — 객관식 16 + 주관식 9 (주관식: 표현 채워 넣기·문장 해석)
// 범위 전체(Why Do We Work? A·B, Food, 월플라워 학습지 1~5), 학습지 위주
// k: 'mc' 객관식(o 보기 5개, a 정답 번호 0~4) / 'fill' 빈칸(a 정답 목록) / 'tr' 해석(a 모범 해석, keys 채점 포인트)
var MOCKS = [
// ═════════════════════ 1회 ═════════════════════
{ title:'모의 기말고사 1회', qs:[
{k:'mc', src:'A · Why Do We Work?', text:
`Schwartz points to research suggesting that people want several things from work that have nothing to do with money. They want to feel that what they do matters — that they are making a difference, however small, to someone or something. They want to feel a sense of growth, to be getting better at something over time. They want some degree of autonomy — to feel that they make decisions, not just follow instructions. And they want to feel that the people around them recognize and appreciate what they contribute.`,
 q:'윗글의 요지로 가장 적절한 것은?',
 o:['사람들은 일을 고를 때 무엇보다 급여 수준을 가장 먼저 고려한다.','사람들은 일에서 돈과 무관한 의미, 성장, 자율성, 인정을 원한다.','지시를 정확히 따르는 능력이 직장에서 가장 중요하다.','사람들은 동료의 인정보다 상사의 평가를 더 중요하게 여긴다.','성장의 기회는 높은 연봉을 통해서만 얻을 수 있다.'],
 a:1, e:'선생님 정리본 핵심: People want more than money from work — meaning(matters), growth, autonomy, recognition.'},
{k:'mc', src:'A · Why Do We Work?', text:
`Smith believed that people are essentially lazy. <u>①Giving</u> the choice, he thought, most people would prefer to do <u>②as little as possible</u>. Work, in Smith's framework, is something <u>③we endure</u> in exchange for money. <u>④The more unpleasant</u> the task, the more money you need to pay someone to do it. And the more tightly you control workers — <u>⑤monitoring</u> them, measuring them, rewarding them for output — the better they will perform.`,
 q:'밑줄 친 부분 중 어법상 틀린 것은?', o:['①','②','③','④','⑤'], a:0,
 e:'Given the choice = If they were given the choice (수동 분사구문). 사람들이 선택권을 "받는" 입장이라 Given이 맞아요.'},
{k:'mc', src:'A · Why Do We Work?', text:
`This is what Schwartz calls the perversity of incentives: when you try to measure and reward one narrow aspect of a complex job, you often destroy the parts of the job that made it worth doing in the first place. You get the __________, but you lose the meaning.`,
 q:'빈칸에 들어갈 말로 가장 적절한 것은?', o:['respect','freedom','metric','curiosity','calling'], a:2,
 e:'"You get the metric, but you lose the meaning." 숫자(지표)는 얻지만 의미는 잃는다 — 인센티브의 역설.'},
{k:'mc', src:'A · Why Do We Work?', text:
`Imagine someone who becomes a teacher because they genuinely want to help young people understand the world. … Now imagine that this teacher's school introduces a new system: their performance will be evaluated entirely on the basis of their students' standardized test scores. … Some teachers simply "teach to the test" — drilling students on the specific formats and question types they will face, at the expense of deeper understanding. Not because they want to, but because the system forces them to.`,
 q:'윗글의 내용과 일치하지 않는 것은?',
 o:['교사는 처음에 학생들이 세상을 이해하도록 돕고 싶어서 교사가 되었다.','새 제도는 교사를 학생들의 표준화 시험 점수만으로 평가한다.','일부 교사는 시험 형식과 문제 유형을 반복 연습시킨다.','교사들은 시험용 수업을 스스로 원해서 선택한다.','시험용 수업은 더 깊은 이해를 희생시킨다.'],
 a:3, e:'Not because they want to, but because the system forces them to — 원해서가 아니라 제도가 강요해서.'},
{k:'mc', src:'B · Why Do We Work?', text:
`In 1930, the economist John Maynard Keynes made a prediction. By the end of the 20th century, he said, technological progress would be so advanced that countries like the United States and Britain would have achieved a 15-hour working week. … It didn't happen. In fact, the opposite happened. We work more. The technology has arrived, and it has been used — but not to give us free time. Instead, it's been used to figure out new ways to keep us __________.`,
 q:'빈칸에 들어갈 말로 가장 적절한 것은?', o:['busy','free','healthy','rich','safe'], a:0,
 e:'기술은 자유 시간을 주는 대신 우리를 계속 바쁘게(keep us busy) 만드는 데 쓰였다.'},
{k:'mc', src:'B · Why Do We Work?', text:
`There are the "flunkies" — people who exist primarily to make their superiors look or feel important. … Then there are "box tickers" — employees whose job is to demonstrate that an organization is doing something it may not actually be doing. … Then there are "taskmasters" — people whose entire role is to manage other people who could manage themselves perfectly well, or to assign tasks that don't need to be done.`,
 q:'윗글의 유형과 예시의 연결이 적절하지 않은 것은?',
 o:['flunkies – 손님이 거의 오지 않는 접수원','flunkies – 상사가 딱히 도움이 필요 없는 개인 비서','box tickers – 요양원 만족도 설문 설계에 시간을 다 써서 활동은 못 여는 직원','taskmasters – 스스로 잘 관리하는 사람들을 관리하는 사람','taskmasters – 쓰레기를 수거하는 환경미화원'],
 a:4, e:'환경미화원·농장 노동자는 "bad job(힘들고 보수가 적은 일)"이지 pointless job이 아니에요. 사회에 꼭 필요한 일!'},
{k:'mc', src:'B · Why Do We Work?', text:
`We need to feel that our effort and our time connect to something beyond ourselves — a product that someone uses, a person who is helped, a problem that is solved. When <u>that connection</u> is absent, something goes wrong. People become depressed, cynical, and disengaged.`,
 q:'밑줄 친 that connection이 의미하는 것으로 가장 적절한 것은?',
 o:['동료들과의 친밀한 인간관계','내 노력과 시간이 나를 넘어선 무언가와 이어지는 것','회사와 정부 사이의 협력','좋은 급여와 편한 근무 조건','상사의 지시와 부하의 복종'],
 a:1, e:'that connection = 앞 문장 "our effort and our time connect to something beyond ourselves".'},
{k:'mc', src:'F · Food', text:
`The point isn't which view is correct. The point is that both positions — eating meat and not eating it — are grounded in values about how animals should be treated, what our obligations to other living creatures are, and what kind of world we want to live in. The moment you bring those questions into your food choices, you are doing ethics.`,
 q:'윗글의 요지로 가장 적절한 것은?',
 o:['고기를 먹지 않는 것만이 윤리적인 선택이다.','인간은 잡식 동물이므로 고기를 먹어도 된다.','육식과 채식 모두 가치관에 근거한 윤리적 입장이다.','동물에 대한 의무는 음식 선택과 관계가 없다.','어느 관점이 옳은지 과학적으로 판단해야 한다.'],
 a:2, e:'The point isn\'t which view is correct → 두 입장 모두 가치관(values)에 뿌리를 둔다(be grounded in).'},
{k:'mc', src:'F · Food', text:
`The moment you chose the chicken and left the tofu, or drank the milk and skipped the orange juice, you made <u>①a series of decisions</u> that — whether you realized it or not — <u>②were shaped</u> by values. … After all, eating is one of the most ordinary <u>③things</u> humans do. … But food scholars and ethicists argue that underneath these everyday moments, something <u>④very deeper</u> is always <u>⑤at work</u>.`,
 q:'밑줄 친 부분 중 어법상 틀린 것은?', o:['①','②','③','④','⑤'], a:3,
 e:'비교급 강조는 much / far / even / still / a lot — very는 비교급을 꾸밀 수 없어요. → much deeper'},
{k:'mc', src:'W 학습지 1', text:
`MR. CALLAHAN: Are you proud of being a senior taking freshman shop, Patty-Cakes?
PATRICK: My name is Patrick. You call me Patrick or you call me nothing.
MR. CALLAHAN: Okay... Nothing.
CHARLIE (V.O.): I felt really bad for Patrick. He wasn't doing the impersonation to be mean or anything. He was just trying to make us freshmen feel better.`,
 q:'윗글에 대한 설명으로 적절하지 않은 것은?',
 o:['패트릭은 졸업반이지만 신입생 공작 수업을 듣는다.','캘러핸 선생님은 패트릭을 놀리며 부른다.','패트릭의 말을 이용해 선생님은 그를 Nothing이라고 부른다.','찰리는 패트릭이 못되게 굴려고 흉내를 냈다고 생각한다.','찰리는 패트릭이 신입생들 기분을 낫게 해 주려 했다고 본다.'],
 a:3, e:'He wasn\'t doing the impersonation to be mean — 못되게 굴려고 한 게 아니라 신입생 기분을 풀어 주려고(make us freshmen feel better).'},
{k:'mc', src:'W 학습지 1', text:
`BILL: You can skip the quiz if you tell me which author invented the paperback book. Anyone? He's British. He also invented the serial. In fact, at the end of chapter 3 of his first novel, he had a man hanging off a cliff by his fingernails. Hence, the term __________.`,
 q:'빈칸에 들어갈 말로 가장 적절한 것은?', o:['paperback','cliffhanger','pop quiz','term paper','box office'], a:1,
 e:'절벽(cliff)에 매달린(hanging) 장면 → cliffhanger: 다음 이야기를 궁금하게 만드는 아슬아슬한 결말.'},
{k:'mc', src:'W 학습지 2', text:
`PATRICK: Everybody! Everyone. Raise your glasses to Charlie.
CHARLIE: What did I do?
PATRICK: You didn't do anything. We just want to toast our new friend. You see things. And you understand. You're a wallflower.
CHARLIE: I didn't think anyone noticed me.
SAM: Welcome to the island of misfit toys.`,
 q:'윗글에서 wallflower가 뜻하는 바로 가장 적절한 것은?',
 o:['파티의 중심에서 분위기를 이끄는 사람','남들이 못 보는 것을 보고 이해하는 조용한 관찰자','인기 많은 운동부 학생','꽃을 키우는 것을 좋아하는 사람','친구를 쉽게 배신하는 사람'],
 a:1, e:'You see things. And you understand. → 조용히 뒤에서 지켜보며 이해하는 사람. 반대말 social butterfly.'},
{k:'mc', src:'W 학습지 2', text:
`PATRICK: Thanks for <u>①not calling</u> me "Nothing," by the way.
SAM: Could the bathrooms here be more disgusting?
PATRICK: Yes, they <u>②call it the men's room</u>.
CHARLIE: I could make a copy <u>③to</u> you.
PATRICK: I <u>④used to be</u> popular before Sam got me some good music.
CHARLIE: I look forward to <u>⑤that big talk</u>.`,
 q:'밑줄 친 부분 중 어법상 틀린 것은?', o:['①','②','③','④','⑤'], a:2,
 e:'make는 3형식으로 바꿀 때 전치사 for: make a copy for you. (give/tell은 to, make/buy는 for)'},
{k:'mc', src:'W 학습지 3', text:
`CHARLIE: Why do nice people choose the wrong people to date?
BILL: Are we talking about anyone specific?
BILL: We accept the love we think we deserve.
CHARLIE: Can we make them know they deserve more?
BILL: We can try.`,
 q:'Bill의 말 "We accept the love we think we deserve."의 의미로 가장 적절한 것은?',
 o:['사랑은 노력하면 누구나 얻을 수 있다.','사람은 자기가 받을 자격이 있다고 생각하는 만큼의 사랑을 받아들인다.','좋은 사람은 항상 좋은 사람을 만난다.','사랑은 받는 것보다 주는 것이 더 중요하다.','자격이 없는 사람은 사랑받을 수 없다.'],
 a:1, e:'the love (that) we think we deserve — 우리가 받을 자격이 있다고 "생각하는" 사랑. 영화의 핵심 대사!'},
{k:'mc', src:'W 학습지 4', text:
`CHRIS: How are you feeling, Charlie?
CHARLIE: Good.
CHRIS: You know what I mean. Is it bad tonight?
CHARLIE: No. I'm not picturing things anymore. And when I do, I can just shut it off.
CHRIS: Mom did say you have good friends now. And maybe if it does get bad again, you can just talk to them, yeah?
CHARLIE: Yeah. Especially Sam. She's great. I'm going to ask her out at New Years.`,
 q:'윗글의 내용과 일치하는 것은?',
 o:['찰리는 요즘도 매일 밤 나쁜 장면이 떠올라 괴롭다.','크리스는 엄마에게서 찰리에게 좋은 친구들이 생겼다고 들었다.','찰리는 형에게 고민을 말하지 않겠다고 한다.','찰리는 이미 샘에게 데이트 신청을 했다.','크리스는 찰리의 친구들을 믿지 못한다.'],
 a:1, e:'Mom did say you have good friends now (did = 강조). 찰리는 새해에 샘에게 데이트 신청할 "예정"(going to).'},
{k:'mc', src:'W 학습지 5', text:
`Writer Mimi Sameera believes that as a teenager, Charlie was the kind of character she needed to see on TV: "By seeing his mental health journey, I was able to confront my own." … One reason for this is that its portrayal of mental illness is not over the top. "Teen trauma (in the media) always has a bit of romanticism in it, whereas Charlie's mental illness is not portrayed like that. It's a part of him, but it's not his whole story."`,
 q:'윗글의 요지로 가장 적절한 것은?',
 o:['10대 트라우마는 낭만적으로 그려야 감동적이다.','월플라워는 정신 질환을 과장 없이 솔직하게 그려 위안을 주었다.','찰리의 정신 질환은 영화 이야기의 전부이다.','TV는 10대의 정신 건강을 악화시킨다.','정신 질환은 가족에게도 숨겨야 한다.'],
 a:1, e:'not over the top(과장되지 않음), not romanticized → 10대들의 comfort character가 됨.'},
// 주관식 9
{k:'fill', src:'A · Why Do We Work?', q:'우리말에 맞게 빈칸에 알맞은 말을 쓰시오. (1단어)', text:'Imagine __________ half of every waking day doing something you don\'t want to do, … <br>(깨어 있는 매일의 절반을 하기 싫은 일을 하며 보낸다고 상상해 보라.)', a:['spending'], e:'imagine + 동명사 / spend + 시간 + -ing'},
{k:'fill', src:'A · Why Do We Work?', q:'우리말에 맞게 빈칸에 알맞은 말을 쓰시오. (3단어)', text:'You are, at heart, trying to __________ doing as little as possible. <br>(당신은 속으로는 최대한 적게 일하고도 무사히 넘어가려 한다.)', a:['get away with'], e:'get away with: ~하고도 무사히 넘어가다'},
{k:'fill', src:'W 학습지 1', q:'우리말에 맞게 빈칸에 알맞은 말을 쓰시오. (3단어)', text:'Tomorrow is my first day of high school ever, and I really need to __________ this year. <br>(올해는 정말 상황을 바꿔 놓아야 해.)', a:['turn things around'], e:'turn things around: 상황을 바꿔 놓다, 호전시키다'},
{k:'fill', src:'W 학습지 3', q:'우리말에 맞게 빈칸에 알맞은 말을 쓰시오. (2단어)', text:'He even had a play __________ in New York once. <br>(그는 뉴욕에서 연극을 무대에 올린 적도 있다.)', a:['put up'], e:'have + O + p.p. — 연극이 "올려지는" 수동 관계라 put(p.p.) up'},
{k:'fill', src:'W 학습지 4', q:'우리말에 맞게 빈칸에 알맞은 말을 쓰시오. (3단어)', text:'I\'m going to __________ at New Years. <br>(새해에 그녀에게 데이트 신청할 거야.)', a:['ask her out'], e:'ask someone out: 데이트 신청하다. 대명사는 동사와 부사 사이 (ask out her ✗)'},
{k:'tr', src:'W 학습지 3', q:'다음 문장을 우리말로 해석하시오.', text:'We accept the love we think we deserve.', a:'우리는 우리가 받을 자격이 있다고 생각하는 (만큼의) 사랑을 받아들인다.', keys:['accept = 받아들이다','deserve = ~을 받을 자격이 있다','we think 삽입 — "우리가 ~라고 생각하는"']},
{k:'tr', src:'A · Why Do We Work?', q:'다음 문장을 우리말로 해석하시오.', text:'You get the metric, but you lose the meaning.', a:'(측정) 지표는 얻지만, 의미는 잃는다.', keys:['metric = 지표, 측정 기준(숫자)','get ↔ lose 대조']},
{k:'tr', src:'W 학습지 5', q:'다음 문장을 우리말로 해석하시오.', text:'The Perks of Being A Wallflower made many young people feel less alone.', a:'『월플라워』는 많은 젊은이들이 덜 외롭다고 느끼게 해 주었다.', keys:['make + O + 동사원형: O가 ~하게 하다','feel less alone = 덜 외롭다고 느끼다']},
{k:'tr', src:'A · Why Do We Work?', q:'다음 문장을 우리말로 해석하시오.', text:'They want a calling, not just a job.', a:'그들은 단지 직업(일자리)이 아니라 천직(소명)을 원한다.', keys:['calling = 천직, 소명','B, not just A = 단지 A가 아니라 B']},
]},
// ═════════════════════ 2회 ═════════════════════
{ title:'모의 기말고사 2회', qs:[
{k:'mc', src:'A · Why Do We Work?', text:
`A survey conducted in 2014 found that nearly 90 percent of workers around the world were either "not engaged" or "actively disengaged" from their jobs. Think about what that means. Nine out of ten people spend a massive portion of their lives in a state of quiet dissatisfaction — clocking in, getting through the day, and going home. Not because they are lazy. Not because they lack ambition. But because the work itself gives them nothing beyond a __________.`,
 q:'빈칸에 들어갈 말로 가장 적절한 것은?', o:['paycheck','meaning','challenge','friendship','growth'], a:0,
 e:'게을러서도, 야망이 없어서도 아니라 일이 "월급(paycheck)" 말고는 아무것도 주지 않기 때문.'},
{k:'mc', src:'A · Why Do We Work?', text:
`But here's what Schwartz argues: Smith wasn't discovering a fact about human nature. He was creating one. When you design a workplace on the assumption that people don't care about their work, people stop caring about their work. When you monitor every minute of someone's day, you signal that their judgment can't be trusted.`,
 q:'윗글에서 슈워츠가 주장하는 바로 가장 적절한 것은?',
 o:['인간은 본래 게으르다는 스미스의 생각은 과학적 사실이다.','사람을 게으르다고 가정하고 일터를 설계하면 실제로 그렇게 된다.','직원을 1분 단위로 감시해야 판단력이 좋아진다.','사람들은 원래 자기 일에 관심이 없다.','일터 설계는 직원의 태도에 영향을 주지 않는다.'],
 a:1, e:'He was creating one(= a fact): 스미스의 가정이 그런 현실을 "만들어 냈다".'},
{k:'mc', src:'A · Why Do We Work?', text:
`If money were the only reason people work, then people with enough money would stop working entirely. But they don't. Retirees volunteer. Wealthy people start new businesses. Doctors in comfortable practices take on pro bono patients. Artists create work that no one will ever pay them for. Something else is clearly going on.`,
 q:'윗글의 예시들이 공통으로 보여 주는 것은?',
 o:['돈이 충분한 사람은 일을 그만둔다.','돈이 일하는 유일한 이유는 아니다.','의사들은 돈을 가장 중요하게 생각한다.','예술가는 돈을 받아야만 작품을 만든다.','은퇴자는 일을 싫어한다.'],
 a:1, e:'가정법 과거(If money were ~, would stop) — 현실은 반대: 돈 말고 다른 무언가가 작용한다.'},
{k:'mc', src:'A · Why Do We Work?', text:
`A doctor who <u>①spends</u> her days rushing through appointments to meet quota targets may be just as disengaged <u>②as</u> a factory worker on an assembly line. A teacher who is free to follow his students' curiosity, … may find his work <u>③as fulfilling as</u> any work can be. The better question is not "what do I want to do?" <u>④but</u> "what kind of work do I want, and under what conditions?" What would make a day <u>⑤to feel</u> worth having lived?`,
 q:'밑줄 친 부분 중 어법상 틀린 것은?', o:['①','②','③','④','⑤'], a:4,
 e:'사역동사 make + O + 동사원형 → make a day feel. (to feel ✗)'},
{k:'mc', src:'B · Why Do We Work?', text:
`A pointless job — what I've called a "bullshit job" — is not the same as a bad job. A bad job is one that is unpleasant, dangerous, or poorly paid. Garbage collectors, farmworkers, and home care aides often have bad jobs: the work is hard, the pay is low, and the conditions can be miserable. But these jobs are not pointless. They are clearly, obviously necessary. Remove them, and society would notice immediately.`,
 q:'윗글의 내용과 일치하는 것은?',
 o:['무의미한 일과 나쁜 일은 같은 뜻이다.','쓰레기 수거원의 일은 무의미한 일이다.','나쁜 일은 힘들고 보수가 적어도 사회에 필요하다.','재가 요양 보호사의 근무 조건은 언제나 좋다.','나쁜 일이 사라져도 사회는 알아차리지 못한다.'],
 a:2, e:'bad job(힘듦·저임금) ≠ pointless job. 나쁜 일은 없어지면 사회가 즉시 알아차릴 만큼 필요한 일.'},
{k:'mc', src:'B · Why Do We Work?', text:
`The cruelest part is that many pointless jobs come with good salaries and comfortable conditions. You have a nice office and a decent income and the outward markers of success — and yet you spend your days pretending to work, shuffling papers that no one will read, attending meetings that resolve nothing. The meaninglessness is dressed up in the language of professionalism, <u>which</u> makes it harder to name and harder to escape.`,
 q:'밑줄 친 which가 가리키는 것으로 가장 적절한 것은?',
 o:['professionalism이라는 단어','무의미함이 전문성이라는 말로 위장되어 있다는 앞 절 전체','좋은 급여','회의','서류'],
 a:1, e:', which = 앞 문장(절) 전체를 받는 계속적 용법 (= and it). 콤마 뒤 that 불가!'},
{k:'mc', src:'B · Why Do We Work?', text:
`Meanwhile, the jobs that do obviously matter — nurses, teachers, farmworkers, sanitation workers, carers — are often precisely the jobs that are paid the least and respected the least. There is something deeply __________ about this. The more clearly a job benefits other people, the less, it seems, you can expect to be compensated for it.`,
 q:'빈칸에 들어갈 말로 가장 적절한 것은?', o:['fair','inverted','natural','reasonable','obvious'], a:1,
 e:'남에게 도움이 될수록 보상은 적다 → 심하게 뒤바뀐(deeply inverted) 상황.'},
{k:'mc', src:'F · Food', text:
`Research consistently shows that beef production, for example, generates significantly more greenhouse gas emissions per kilogram than chicken, and far more than vegetables or grains. A burger doesn't just require a cow — it requires enormous quantities of water, vast tracts of land (often cleared forests), and significant fossil fuel energy.`,
 q:'윗글의 내용과 일치하지 않는 것은?',
 o:['소고기는 닭고기보다 kg당 온실가스를 훨씬 많이 배출한다.','소고기는 채소나 곡물보다 온실가스를 훨씬 많이 배출한다.','버거 하나에는 많은 물이 필요하다.','버거 생산에 쓰이는 땅은 흔히 숲을 밀어낸 곳이다.','버거 생산에는 화석 연료가 거의 쓰이지 않는다.'],
 a:4, e:'significant fossil fuel energy — 상당한 화석 연료 에너지가 든다.'},
{k:'mc', src:'F · Food', text:
`In most wealthy countries, the people who pick fruits and vegetables, process meat, and pack grocery shelves are among the lowest-paid workers in the economy. Many are migrants. Many work in unsafe conditions. Many are not covered by basic labor protections. The food they produce ends up being cheap for consumers — partly because their labor is so cheap.`,
 q:'윗글의 주제로 가장 적절한 것은?',
 o:['음식 뒤에 있는 저임금 노동자들의 현실','부유한 나라의 식료품 가격 상승','이주민의 음식 문화','안전한 식품을 고르는 방법','과일과 채소의 영양 가치'],
 a:0, e:'음식 윤리의 세 번째 차원: the people behind our food (Justice at the Table).'},
{k:'mc', src:'W 학습지 1', text:
`CHARLIE (V.O.): Dear Friend, I am writing to you because she said you listen and understand and didn't try to sleep with that person at that party even though you could have. Please don't try to figure out who she is because then you might figure out who I am, and I don't want you to do that. I just need to know that people like you exist.`,
 q:'윗글에서 찰리에 대해 알 수 있는 것은?',
 o:['편지를 받는 사람의 정체를 정확히 알고 있다.','자신이 누구인지 상대가 알기를 원하지 않는다.','파티에서 누군가와 싸웠다.','편지를 쓰는 이유는 돈을 빌리기 위해서다.','상대에게 직접 만나자고 제안한다.'],
 a:1, e:'I don\'t want you to do that (= figure out who I am). want + O + to V.'},
{k:'mc', src:'W 학습지 1', text:
`CHARLIE (V.O.): When my sister said no, I thought maybe my old friend Susan would want to have lunch with me. In middle school, Susan was very fun to be around, but now she doesn't like to say hi to me anymore. And then there's Brad Hays, who's the quarterback of our team. … So, I thought maybe he'd say hi to me. But Brad's a senior, and I'm me, so... who am I kidding?`,
 q:'"who am I kidding?"에 담긴 찰리의 심정으로 가장 적절한 것은?',
 o:['브래드가 당연히 인사해 줄 거라는 확신','브래드가 자기에게 인사할 리 없다는 체념','수전에게 화가 난 마음','누나에 대한 고마움','점심시간에 대한 기대'],
 a:1, e:'Who am I kidding? = 내가 누굴 속이겠어(그럴 리 없지). 졸업반 인기 선수가 나한테 인사할 리 없다는 체념.'},
{k:'mc', src:'W 학습지 2', text:
`SAM: He's not my boyfriend. He's my stepbrother. My mom finally left my worthless dad and married his nice dad when we moved here.`,
 q:'윗글을 통해 알 수 있는 샘과 패트릭의 관계는?',
 o:['연인','친남매','의붓남매','사촌','이웃'], a:2,
 e:'stepbrother: 부모의 재혼으로 생긴 피가 섞이지 않은 형제. (Secret Santa에서 "big brother by 3 weeks"라고도 부름)'},
{k:'mc', src:'W 학습지 2', text:
`CHARLIE: Sam, you have such pretty brown eyes, the kind of pretty that deserves to make a big deal about itself. …
SAM: Well, where is Michael tonight?
CHARLIE: Oh, he shot himself last May. I kind of wish he'd left a note.`,
 q:'"I kind of wish he\'d left a note."에 대한 설명으로 가장 적절한 것은?',
 o:['마이클이 유서를 남겨서 다행이라는 뜻이다.','I wish + 가정법 과거완료로, 과거 사실과 반대되는 소망을 나타낸다.','he\'d는 he would의 줄임말이다.','미래에 일어날 일을 바라는 표현이다.','마이클이 지금 쪽지를 쓰고 있다는 뜻이다.'],
 a:1, e:'he\'d = he had → I wish + had p.p.: (과거에) ~했더라면 좋을 텐데 — 실제로는 유서를 남기지 않음.'},
{k:'mc', src:'W 학습지 3', text:
`MARY ELIZABETH: Wait, guys... a receipt! She actually paid!
PATRICK: Impossible! …
PATRICK: This collection of presents is so gay that I think I must have given them to myself. But despite that distinct possibility, I'm going to have to go with... drum roll... Charlie. …
PATRICK: Well, you'll be surprised to know that your secret santa is actually... me.`,
 q:'윗글의 내용과 일치하지 않는 것은?',
 o:['앨리스는 선물을 실제로 돈을 내고 샀다.','패트릭은 자기 시크릿 산타로 찰리를 추측했다.','패트릭은 찰리의 시크릿 산타였다.','must have given은 과거에 대한 강한 추측이다.','메리 엘리자베스는 영수증을 보고 실망했다.'],
 a:4, e:'I\'m so touched. — 메리 엘리자베스는 감동했어요(앨리스는 평소 청바지를 훔치던 친구).'},
{k:'mc', src:'W 학습지 3', text:
`CHARLIE (V.O.): Dear Friend, I'm sorry I haven't written for awhile, but I've been trying hard not to be a loser. For example, I am trying to participate by listening to Sam's collection of big rock ballads and thinking about love. … I am also writing essays and studying extra books outside of class. As it turns out, Mr. Anderson is a writer. He even had a play put up in New York once, which I think is very impressive. He and his wife might go back there after this year. And I know this is selfish, but I really hope he doesn't.`,
 q:'윗글의 내용과 일치하지 않는 것은?',
 o:['찰리는 한동안 편지를 쓰지 못했다.','찰리는 샘의 록 발라드를 들으며 어울리려고 노력한다.','앤더슨 선생님은 뉴욕에서 연극을 올린 적이 있다.','찰리는 앤더슨 선생님이 뉴욕으로 돌아가기를 바란다.','찰리는 수업 외에도 에세이를 쓰고 책을 공부한다.'],
 a:3, e:'I really hope he doesn\'t (go back). — 이기적인 줄 알지만 선생님이 떠나지 않기를 바람.'},
{k:'mc', src:'W 학습지 5', text:
`Writer and creative Zara Afthab tells Dazed that "even though the overarching storyline is devastating and deeply moving, it wasn't what made me love it as a teen. Instead, it was Charlie's relationships with his friends and how they communally consumed culture and media together. … Those things felt so magical, finite, and real."`,
 q:'자라 아프타브가 10대 때 이 영화를 사랑한 이유로 가장 적절한 것은?',
 o:['충격적이고 감동적인 전체 줄거리','찰리와 친구들의 관계와 문화를 함께 즐긴 방식','유명한 배우들의 연기','화려한 영상미','정신 질환에 대한 의학적 정보'],
 a:1, e:'it wasn\'t what made me love it(줄거리 X) → Instead, Charlie\'s relationships ~ communally consumed culture.'},
// 주관식
{k:'fill', src:'B · Why Do We Work?', q:'우리말에 맞게 빈칸에 알맞은 말을 쓰시오. (3단어)', text:'I want to suggest a disturbing answer: because we invented new jobs to __________. <br>(빈 시간을 채우려고 우리가 새 직업을 만들어 냈기 때문이다.)', a:['fill the time'], e:'fill the time: (빈) 시간을 채우다 / to fill: 목적의 to부정사'},
{k:'fill', src:'B · Why Do We Work?', q:'우리말에 맞게 빈칸에 알맞은 말을 쓰시오. (3단어)', text:'The meaninglessness is __________ the language of professionalism. <br>(그 무의미함은 전문성이라는 말로 위장되어 있다.)', a:['dressed up in'], e:'be dressed up in: ~으로 위장되다(치장되다)'},
{k:'fill', src:'F · Food', q:'우리말에 맞게 빈칸에 알맞은 말을 쓰시오. (3단어)', text:'We cannot __________ food ethics. <br>(우리는 음식 윤리에서 빠져나올 수 없다.)', a:['opt out of'], e:'opt out of: ~에서 빠져나오다 ↔ opt in'},
{k:'fill', src:'W 학습지 2', q:'우리말에 맞게 빈칸에 알맞은 말을 쓰시오. (1단어)', text:'Look, I __________ him on. You saw it. <br>(봐, 내가 그를 부추긴 거야. 너도 봤잖아.)', a:['egged'], e:'egg someone on: ~를 부추기다 (과거형 egged)'},
{k:'fill', src:'W 학습지 3', q:'우리말에 맞게 빈칸에 알맞은 말을 쓰시오. (1단어)', text:'I\'m trying not to be __________. <br>(나는 (남을) 섣불리 판단하지 않으려고 노력하고 있어.)', a:['judgmental','judgemental'], e:'judgmental: 남을 섣불리 판단하는 / try not to V'},
{k:'tr', src:'W 학습지 2', q:'다음 문장을 우리말로 해석하시오.', text:'Welcome to the island of misfit toys.', a:'부적응 장난감들의 섬에 온 걸 환영해.', keys:['misfit = 어울리지 못하는, 부적응자','어디에도 어울리지 못한 사람들이 모인 곳이라는 비유']},
{k:'tr', src:'F · Food', q:'다음 문장을 우리말로 해석하시오.', text:'There is no neutral plate.', a:'중립적인 접시(식사)는 없다.', keys:['neutral = 중립적인','모든 음식 선택에는 가치관이 담겨 있다는 결론']},
{k:'tr', src:'W 학습지 4', q:'다음 문장을 우리말로 해석하시오.', text:'I\'m not picturing things anymore. And when I do, I can just shut it off.', a:'나는 더 이상 (안 좋은) 장면들이 떠오르지 않아. 그리고 떠오르더라도 그냥 꺼 버릴 수 있어.', keys:['picture = 떠올리다(동사)','not ~ anymore = 더 이상 ~않다','shut it off = 꺼 버리다']},
{k:'tr', src:'B · Why Do We Work?', q:'다음 문장을 우리말로 해석하시오.', text:'Remove them, and society would notice immediately.', a:'그것들(그 직업들)을 없애면, 사회는 즉시 알아차릴 것이다.', keys:['명령문, and ~ = ~해라, 그러면 …할 것이다','notice = 알아차리다']},
]},
// ═════════════════════ 3회 ═════════════════════
{ title:'모의 기말고사 3회', qs:[
{k:'mc', src:'A · Why Do We Work?', text:
`This idea became the foundation of industrial capitalism. It's why factories had time clocks and assembly lines. It's why offices monitor keystrokes and count calls per hour. It's why bonuses are tied to metrics. The entire architecture of modern work is built on the assumption that you are, at heart, trying to get away with doing as little as possible — and that without the right incentives, you will.`,
 q:'윗글의 This idea가 가리키는 스미스의 생각으로 가장 적절한 것은?',
 o:['사람은 본래 게으르므로 돈과 통제가 필요하다.','사람은 의미 있는 일을 원한다.','일은 자율성을 줄 때 성과가 오른다.','자유 시장은 모두에게 해롭다.','감시는 직원의 판단력을 키운다.'],
 a:0, e:'스미스: people are essentially lazy → 돈(incentive)과 통제(monitor/measure)가 필요 → 산업 자본주의의 토대.'},
{k:'mc', src:'A · Why Do We Work?', text:
`Studies of job satisfaction consistently show that meaning and autonomy predict engagement better than salary does, up to a point. Once a person earns enough to meet their basic needs comfortably, more money has very little effect on how much they enjoy or care about their work.`,
 q:'윗글의 내용과 일치하는 것은?',
 o:['급여는 의미와 자율성보다 몰입을 더 잘 예측한다.','기본 생활을 할 만큼 벌고 나면 돈이 더 늘어도 일에 대한 즐거움은 거의 변하지 않는다.','돈은 일의 즐거움에 전혀 영향을 주지 않는다.','자율성은 직업 만족도와 관계가 없다.','기본 욕구를 충족하지 못해도 돈은 중요하지 않다.'],
 a:1, e:'up to a point(어느 정도까지는) / Once ~ basic needs, more money has very little effect.'},
{k:'mc', src:'A · Why Do We Work?', text:
`(A) The question is almost always answered in terms of a job title. A doctor. An engineer. A designer.
(B) But Schwartz would argue that the question is the wrong one. The job title tells you almost nothing about whether the work will be meaningful.
(C) Most people, when they are young, are asked some version of the same question: what do you want to be when you grow up?`,
 q:'(A), (B), (C)를 글의 흐름에 맞게 배열한 것은?',
 o:['(A)-(B)-(C)','(B)-(A)-(C)','(B)-(C)-(A)','(C)-(A)-(B)','(C)-(B)-(A)'], a:3,
 e:'질문 소개(C) → 대답은 늘 직업명(A) → 슈워츠: 그건 잘못된 질문(B).'},
{k:'mc', src:'A · Why Do We Work?', text:
`Work that is adequately compensated is an important social good. But <u>so is work that is worth doing</u>. Half of our waking lives is a terrible thing to waste.`,
 q:'밑줄 친 부분의 의미로 가장 적절한 것은?',
 o:['할 가치가 있는 일도 (사회적으로) 그만큼 중요하다.','할 가치가 있는 일은 보상이 적다.','할 가치가 있는 일은 찾기 어렵다.','보상이 충분한 일만 할 가치가 있다.','사회적으로 좋은 일은 없다.'],
 a:0, e:'so + V + S: ~도 그렇다 (도치) → work worth doing is an important social good, too.'},
{k:'mc', src:'B · Why Do We Work?', text:
`Karl Marx, writing in the 19th century, predicted that automation would eventually eliminate most working-class jobs in manufacturing and agriculture. In broad terms, he was right. … What he didn't predict was the explosion of a whole new category: professional, managerial, clerical, and administrative work.`,
 q:'마르크스가 예측하지 못한 것은?',
 o:['자동화로 제조업 일자리가 사라지는 것','자동화로 농업 일자리가 사라지는 것','전문·관리·사무·행정직이라는 새 분야의 폭발적 증가','노동자가 서비스 산업으로 이동하는 것','노동자가 실업자가 되는 것'],
 a:2, e:'What he didn\'t predict(S) was(V) the explosion of a whole new category.'},
{k:'mc', src:'B · Why Do We Work?', text:
`In 2015, a poll in the UK found that 37 percent of British workers believed their job made no meaningful contribution to the world. Other surveys in other countries have found similar results. More than a third of working people, when asked honestly, suspect that the world would be no worse off if their job simply ceased to exist.`,
 q:'윗글의 내용과 일치하지 않는 것은?',
 o:['2015년 영국에서 여론 조사가 있었다.','영국 노동자의 37%는 자기 일이 세상에 의미 있게 기여하지 않는다고 믿었다.','다른 나라 조사도 비슷한 결과를 보였다.','일하는 사람의 3분의 1 이상이 자기 일이 없어져도 세상은 나빠지지 않을 거라 생각한다.','대부분의 노동자는 자기 일이 없어지면 세상이 크게 나빠질 거라 믿는다.'],
 a:4, e:'be no worse off: 조금도 더 나빠지지 않다 → 3분의 1 이상이 "없어도 된다"고 생각.'},
{k:'mc', src:'B · Why Do We Work?', text:
`When you are young and choosing a career, the questions you're asked are usually about interest, aptitude, and salary. … But there is a question that is almost never asked: does this job need to exist? Does it contribute something real to the world, or does it primarily serve to generate paperwork, justify budgets, and signal activity?`,
 q:'글쓴이가 진로를 고를 때 꼭 물어야 한다고 보는 질문은?',
 o:['나는 무엇을 잘하는가?','나는 무엇을 즐기는가?','이 일은 돈을 얼마나 버는가?','이 일은 꼭 존재해야 하는가?','이 일은 서류를 얼마나 만드는가?'],
 a:3, e:'흥미·적성·급여는 합리적 질문이지만, 거의 묻지 않는 질문 = does this job need to exist?'},
{k:'mc', src:'F · Food', text:
`When people buy Fair Trade coffee or chocolate — products certified to guarantee that farmers received a fair wage — they are making an economic choice with an ethical motivation: they believe that the low price of a cup of coffee should not come at the expense of a farmer's dignity. Is this naive? Some economists would say yes. … Others argue that individual consumer choices can signal values to corporations and governments. Here again, both sides of the debate are making ethical arguments.`,
 q:'윗글의 내용으로 적절하지 않은 것은?',
 o:['공정 무역 제품은 농부가 공정한 임금을 받았음을 보증한다.','공정 무역 구매는 윤리적 동기가 있는 경제적 선택이다.','일부 경제학자는 공정 무역이 순진하다고 본다.','개인의 소비가 기업과 정부에 신호를 줄 수 있다는 의견도 있다.','논쟁의 한쪽만 윤리적 주장을 하고 있다.'],
 a:4, e:'both sides of the debate are making ethical arguments — 양쪽 모두 윤리적 주장.'},
{k:'mc', src:'F · Food', text:
`Ethics is the branch of philosophy <u>①concerned</u> with questions of right and wrong. And food ethics asks: what does it mean <u>②to make</u> a good food choice? Good for the people who <u>③grew, picked, and transported</u> your food before it reached your plate. When you look at eating this way, the cafeteria tray becomes <u>④complicated something</u>. You pick what looks good, what you're <u>⑤used to</u>, or maybe what's cheapest.`,
 q:'밑줄 친 부분 중 어법상 틀린 것은?', o:['①','②','③','④','⑤'], a:3,
 e:'-thing은 형용사가 뒤에서 꾸며요 → something more complicated.'},
{k:'mc', src:'W 학습지 1', text:
`CHARLIE (V.O.): You see, I haven't really talked to anyone outside of my family all summer. But tomorrow is my first day of high school ever, and I really need to turn things around this year. So, I have a plan. As I enter the school for the first time, I will visualize what it will be like on the last day of my senior year. Unfortunately, I counted and that's... 1,385 days from now.`,
 q:'윗글에서 찰리의 계획으로 가장 적절한 것은?',
 o:['여름 내내 친구들과 이야기하기','처음 학교에 들어설 때 졸업반 마지막 날을 머릿속에 그려 보기','1,385일 동안 학교를 쉬기','가족과 더 많은 시간을 보내기','상급생과 싸워서 이기기'],
 a:1, e:'visualize what it will be like on the last day of my senior year — 졸업 날을 상상하며 버티기.'},
{k:'mc', src:'W 학습지 2', text:
`PATRICK: You're so selfish. We looked everywhere for you. You could have told someone.
MARY ELIZABETH: Cry me a river.
PATRICK: How is it that you got meaner since becoming a Buddhist?`,
 q:'"You could have told someone."의 의미로 가장 적절한 것은?',
 o:['너는 누군가에게 말했어야 했다(그런데 안 했다).','너는 누군가에게 이미 말했다.','너는 앞으로 누군가에게 말할 것이다.','너는 아무에게도 말하면 안 된다.','너는 누군가에게 말한 게 틀림없다.'],
 a:0, e:'could have p.p.: ~할 수도 있었는데 (안 했다) — 아쉬움·비난.'},
{k:'mc', src:'W 학습지 2', text:
`PATRICK: Listen, Brad doesn't want anyone to know. This has to be our little secret.
CHARLIE: Our little secret. Agreed.
PATRICK: Thank you. We'll talk later.
CHARLIE: I look forward to that big talk.`,
 q:'윗글에 대한 설명으로 가장 적절한 것은?',
 o:['찰리는 비밀을 지키기로 약속한다.','브래드는 모두가 알기를 원한다.','패트릭은 찰리에게 화를 낸다.','look forward to 뒤에는 동사원형이 온다.','찰리는 나중에 이야기하기 싫어한다.'],
 a:0, e:'Our little secret. Agreed. / look forward to + 명사·동명사 (to는 전치사).'},
{k:'mc', src:'W 학습지 3', text:
`CHARLIE (V.O.): Patrick never likes to be serious, so it took me awhile to get what happened. When he was a junior, Patrick started seeing Brad on the weekends in secret. I guess it was hard, too, because Brad had to get drunk every time they fooled around.`,
 q:'윗글의 "it took me awhile to get what happened"의 get과 같은 의미로 쓰인 것은?',
 o:['My favorite time is lunch because I get to see Sam and Patrick.','Brad had to get drunk every time they fooled around.','We got to the house where the party was.','They lie awake at night thinking about the kid in the back row who isn\'t getting it.','Maybe if it does get bad again, you can just talk to them.'],
 a:3, e:'get what happened: 무슨 일이 있었는지 "이해하다". A지문 the kid who isn\'t getting it도 "이해하다".'},
{k:'mc', src:'W 학습지 4', text:
`And Sam and Patrick looked at me like I said the greatest thing they ever heard. Because the song was that great and because we all really paid attention to it. Five minutes of a lifetime were truly spent, and we felt young in a good way.`,
 q:'"I feel infinite."라고 말한 장면의 분위기로 가장 적절한 것은?',
 o:['지루하고 답답한','두렵고 불안한','벅차고 행복한','슬프고 우울한','화나고 짜증 나는'],
 a:2, e:'infinite(무한한) / felt young in a good way — 벅차고 행복한 순간. (W5의 finite와 반대말!)'},
{k:'mc', src:'W 학습지 5', text:
`"Lots of people blame these types of media for young people's declining mental health, but The Perks of Being A Wallflower didn't make my sadness worse; I was just mentally ill and going through a lot at the time. The film gave me space to sit with it and that's what I needed at that point."`,
 q:'윗글의 내용과 일치하는 것은?',
 o:['이 영화가 화자의 슬픔을 더 악화시켰다.','많은 사람이 미디어를 젊은이 정신 건강 악화의 탓으로 돌린다.','화자는 당시 아무 문제가 없었다.','영화는 화자에게 감정을 피할 방법을 알려 주었다.','화자는 이 영화를 다시는 보고 싶지 않다.'],
 a:1, e:'blame A for B: B를 A의 탓으로 돌리다. 영화는 감정과 함께 머물 공간(space to sit with it)을 줬다.'},
{k:'mc', src:'W 학습지 5', text:
`Music was found through mixtapes and listened <u>①to</u> on vinyl, or shared on long drives, words <u>②written</u> on typewriters, books were read and swapped on worn-out paperbacks, and no one scolded the other <u>③for wearing</u> out the spine. And let's not forget Mary Elizabeth's fanzine on The Rocky Horror Picture Show. Those things <u>④felt so magical</u>, finite, and real. Nura is right; mental illness is not Charlie's whole story, and it's not the film's entire premise <u>⑤too</u>.`,
 q:'밑줄 친 부분 중 어법상 틀린 것은?', o:['①','②','③','④','⑤'], a:4,
 e:'부정문에서 "~도 (아니다)"는 either → it\'s not the film\'s entire premise either.'},
// 주관식
{k:'fill', src:'A · Why Do We Work?', q:'우리말에 맞게 빈칸에 알맞은 말을 쓰시오. (4단어)', text:'You get exactly what you designed for: disengaged workers, __________. <br>(시늉만 하는 무기력한 직원들)', a:['going through the motions'], e:'go through the motions: 시늉만 하다, 형식적으로 하다'},
{k:'fill', src:'B · Why Do We Work?', q:'우리말에 맞게 빈칸에 알맞은 말을 쓰시오. (3단어)', text:'Whether that busyness __________ anything is a question each of us has to answer for ourselves. <br>(그 바쁨이 의미 있는 결과로 이어지는지는 각자 스스로 답해야 할 질문이다.)', a:['adds up to'], e:'add up to: ~이 되다, ~로 귀결되다 / whether절 주어 → 단수 동사 is'},
{k:'fill', src:'F · Food', q:'우리말에 맞게 빈칸에 알맞은 말을 쓰시오. (1단어)', text:'We can eat on autopilot. But even that is a choice — a choice to __________ convenience over other considerations. <br>(다른 것보다 편리함을 우선시하는 선택)', a:['prioritize','prioritise'], e:'prioritize A over B: A를 B보다 우선시하다'},
{k:'fill', src:'W 학습지 3', q:'우리말에 맞게 빈칸에 알맞은 말을 쓰시오. (1단어)', text:'I don\'t know. She __________ people around sometimes. <br>(그녀는 가끔 사람들한테 이래라저래라 해.)', a:['bosses'], e:'boss someone around: 이래라저래라 하다 — 주어 She(3인칭 단수) → bosses'},
{k:'fill', src:'W 학습지 5', q:'우리말에 맞게 빈칸에 알맞은 말을 쓰시오. (1단어)', text:'Teen trauma (in the media) always has a bit of romanticism in it, __________ Charlie\'s mental illness is not portrayed like that. <br>(반면에 찰리의 정신 질환은 그렇게 그려지지 않는다.)', a:['whereas'], e:'whereas: 반면에 (대조의 접속사)'},
{k:'tr', src:'W 학습지 4', q:'다음 문장을 우리말로 해석하시오.', text:'You have no idea how good you have it.', a:'네가 얼마나 (형편이) 좋은지 너는 모를 거야. (= 네가 얼마나 복 받은 건지 넌 몰라.)', keys:['You have no idea = 넌 모를 거야','have it good = 형편이 좋다, 복 받았다','how + 형용사 + S + V 간접의문문']},
{k:'tr', src:'B · Why Do We Work?', q:'다음 문장을 우리말로 해석하시오.', text:'This is a crisis of meaning at the heart of modern economic life.', a:'이것은 현대 경제생활의 핵심에 있는 의미의 위기다.', keys:['crisis of meaning = 의미의 위기','at the heart of = ~의 핵심에']},
{k:'tr', src:'W 학습지 5', q:'다음 문장을 우리말로 해석하시오.', text:'It\'s a part of him, but it\'s not his whole story.', a:'그것(정신 질환)은 그의 일부이지만, 그의 이야기 전부는 아니다.', keys:['a part of = ~의 일부','not ~ whole = 전부는 아니다']},
{k:'tr', src:'F · Food', q:'다음 문장을 우리말로 해석하시오.', text:'But either way, asking the question is already a start.', a:'하지만 어느 쪽이든, 그 질문을 던지는 것 자체가 이미 시작이다.', keys:['either way = 어느 쪽이든','동명사 주어 asking the question → 단수 동사 is']},
]},
];
