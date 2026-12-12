// 쭈 영어 기말 대비 - 지문/해석/필기 정리 데이터
// '@' 로 시작하는 표현·문법 = 쭈 필기에 있던 것(✍️), 없는 것 = 보충(➕)
var DATA_VERSION = '2026-12-12';

var PASSAGES = {
A: {
 id:'A', name:'Why Do We Work? (Part A)', tag:'Adam Smith vs Barry Schwartz · 사람들이 일에서 원하는 것',
 title:`Why Do We Work?`, sub:`Work is about more than money — but what, exactly, should it be about?`,
 claimK:`사람은 본래 게으르다는 애덤 스미스의 가정이 오히려 무기력한 일터를 만들었다. 사람들은 일에서 돈보다 의미·성장·자율성·인정을 원하므로, '무슨 직업을 가질까'가 아니라 '어떤 일을, 어떤 조건에서 하고 싶은가'를 물어야 한다.`,
 claimE:`Smith's belief that people are lazy created disengaged workers; since people want meaning and autonomy more than money, we should ask what kind of work we want and under what conditions.`,
 secs:[
 {t:`Half Our Waking Lives`, tk:`깨어 있는 삶의 절반`, sk:`전 세계 노동자의 약 90%가 일에 몰입하지 못한다 — 게을러서가 아니라 일이 월급 외에 아무것도 주지 않기 때문.`, ps:[
  {s:[
   [`Imagine spending half of every waking day doing something you don't want to do, in a place you don't particularly want to be, surrounded by people you didn't choose.`,`깨어 있는 매일의 절반을, 하고 싶지 않은 무언가를 하면서, 특별히 있고 싶지 않은 장소에서, 당신이 선택하지 않은 사람들에게 둘러싸여 보내는 것을 상상해 보라.`,`하루 중 깨어 있는 시간의 절반을, 별로 있고 싶지도 않은 곳에서 고르지도 않은 사람들과 함께 하기 싫은 일을 하며 보낸다고 상상해 보자.`],
   [`That is the reality of work for most people alive today.`,`그것이 오늘날 살아 있는 대부분의 사람들에게 일의 현실이다.`,`이것이 오늘날 대부분의 사람들이 겪는 일의 현실이다.`]],
   sum:`하루 깨어 있는 시간의 절반을 원치 않는 일·장소·사람과 보내는 것이 대부분 사람의 현실이다.`,
   ex:[`waking day|깨어 있는 하루`,`surrounded by|~에 둘러싸인`,`alive today|오늘날 살아 있는`],
   gr:[`Imagine + 동명사(spending): imagine은 동명사를 목적어로 쓴다.`,`spend + 시간 + -ing: ~하며 시간을 보내다 (spending half ... doing something)`,`surrounded by people: 수동 분사구(사람들에게 '둘러싸이는' 입장이라 과거분사)`]},
  {s:[
   [`A survey conducted in 2014 found that nearly 90 percent of workers around the world were either "not engaged" or "actively disengaged" from their jobs.`,`2014년에 실시된 한 설문조사는 전 세계 노동자의 거의 90퍼센트가 자신의 일에 "몰입하지 않거나" "적극적으로 몰입하지 않는" 상태라는 것을 발견했다.`,`2014년 조사에 따르면 전 세계 직장인의 약 90%가 일에 마음을 붙이지 못하거나 아예 일에서 마음이 떠나 있었다.`],
   [`Think about what that means.`,`그것이 무엇을 의미하는지 생각해 보라.`,`이게 무슨 뜻인지 생각해 보자.`],
   [`Nine out of ten people spend a massive portion of their lives in a state of quiet dissatisfaction — clocking in, getting through the day, and going home.`,`열 명 중 아홉 명이 삶의 막대한 부분을 조용한 불만족의 상태로 보낸다 — 출근 기록을 하고, 하루를 버티고, 집에 간다.`,`열 명 중 아홉은 인생의 큰 부분을 말없이 불만을 품은 채 보낸다. 출근 도장 찍고, 하루를 버티고, 퇴근하는 식으로.`],
   [`Not because they are lazy.`,`그들이 게으르기 때문이 아니다.`,`게을러서가 아니다.`],
   [`Not because they lack ambition.`,`그들이 야망이 부족하기 때문이 아니다.`,`야망이 없어서도 아니다.`],
   [`But because the work itself gives them nothing beyond a paycheck.`,`그러나 일 그 자체가 그들에게 월급 이상의 아무것도 주지 않기 때문이다.`,`일 자체가 월급 말고는 아무것도 주지 않기 때문이다.`]],
   sum:`2014년 조사: 전 세계 노동자 약 90%가 일에 몰입하지 못함. 이유는 게으름·야망 부족이 아니라, 일이 월급 외에 아무것도 주지 않기 때문.`,
   ex:[`conducted|실시된`,`engaged|몰입한 ↔ disengaged 몰입하지 않는, 무기력한`,`a massive portion of|~의 막대한 부분`,`dissatisfaction|불만족`,`clock in|출근 기록을 하다`,`get through the day|하루를 버티다`,`lack|~이 부족하다(타동사)`,`ambition|야망`,`paycheck|월급`],
   gr:[`A survey (conducted in 2014) found: 과거분사 후치 수식 — '실시된' 설문이 주어, 동사는 found`,`either A or B: A이거나 B`,`Not because A ... But because B: A 때문이 아니라 B 때문이다`,`lack은 타동사 → lack ambition (O) / lack of ambition (X, 동사로 쓸 때)`]},
  {s:[
   [`How did we get here?`,`우리는 어떻게 여기에 이르렀는가?`,`어쩌다 이렇게 되었을까?`],
   [`And more importantly: does it have to be this way?`,`그리고 더 중요하게는: 그것이 이런 식이어야만 하는가?`,`그리고 더 중요한 질문 — 꼭 이래야만 할까?`]],
   sum:`문제 제기: 어쩌다 이렇게 됐고, 꼭 이래야만 하는가?`,
   ex:[`get here|이 지경에 이르다`,`more importantly|더 중요하게는`],
   gr:[`does it have to ~?: have to(~해야 한다)의 의문문`]}
 ]},
 {t:`The Story We Inherited`, tk:`우리가 물려받은 이야기`, sk:`스미스: 인간은 본래 게으르다 → 돈과 통제가 필요 → 산업 자본주의의 토대. 슈워츠: 스미스는 사실을 발견한 게 아니라 만들어 냈다.`, ps:[
  {s:[
   [`To understand why modern work feels the way it does, we need to go back to the 18th century — to a Scottish economist named Adam Smith.`,`현대의 일이 왜 그런 식으로 느껴지는지 이해하기 위해, 우리는 18세기로 — 애덤 스미스라는 이름의 스코틀랜드 경제학자에게로 — 돌아갈 필요가 있다.`,`요즘 일이 왜 이렇게 느껴지는지 알려면 18세기, 스코틀랜드 경제학자 애덤 스미스까지 거슬러 올라가야 한다.`]],
   sum:`현대 일의 모습을 이해하려면 18세기 애덤 스미스로 돌아가야 한다.`,
   ex:[`@inherited|물려받은`,`the way it does|그런 방식으로(= feels the way it feels)`,`named|~라는 이름의`],
   gr:[`To understand: 목적의 to부정사(~하기 위해)`,`why modern work feels ~: 간접의문문(why + S + V)`,`an economist named Adam Smith: 과거분사 후치 수식`]},
  {s:[
   [`Smith is best known for the idea that free markets, powered by self-interest, produce the best outcomes for everyone.`,`스미스는 자기 이익에 의해 움직이는 자유 시장이 모두에게 최선의 결과를 만들어 낸다는 생각으로 가장 잘 알려져 있다.`,`스미스는 '각자 자기 이익을 좇으면 자유 시장이 모두에게 가장 좋은 결과를 낸다'는 생각으로 유명하다.`],
   [`But he also had a view of human beings and their relationship to work — a view that has quietly shaped the way work is organized ever since.`,`그러나 그는 또한 인간과 그들의 일과의 관계에 대한 관점을 가지고 있었다 — 그 이후로 일이 조직되는 방식을 조용히 형성해 온 관점을.`,`그런데 그에게는 인간과 일의 관계에 대한 생각도 있었고, 이 생각이 그 뒤로 일이 짜이는 방식을 은근히 결정해 왔다.`]],
   sum:`스미스는 자유 시장 이론으로 유명하지만, 인간과 일에 대한 그의 관점이 이후 일의 조직 방식을 조용히 만들어 왔다.`,
   ex:[`@powered by|~에 의해 움직이는(동력을 얻는)`,`@self-interest|자기 이익`,`be known for|~로 알려져 있다`,`outcome|결과`,`shape|형성하다`,`ever since|그 이후로 줄곧`],
   gr:[`the idea that ~: 동격 that(뒤에 완전한 문장)`,`free markets, (powered by self-interest,) produce: 삽입된 분사구 — 주어 markets, 동사 produce`,`a view that has quietly shaped: 주격 관계대명사 + 현재완료(계속)`,`the way work is organized: the way + S + V (the way how로는 쓰지 않음)`]},
  {s:[
   [`Smith believed that people are essentially lazy.`,`스미스는 사람들이 본질적으로 게으르다고 믿었다.`,`스미스는 인간이 원래 게으르다고 믿었다.`],
   [`Given the choice, he thought, most people would prefer to do as little as possible.`,`선택권이 주어진다면, 대부분의 사람들은 가능한 한 적게 하는 것을 선호할 것이라고 그는 생각했다.`,`그는 사람들에게 고를 수 있게 하면 대부분 최대한 일을 적게 하려 할 거라고 봤다.`],
   [`Work, in Smith's framework, is something we endure in exchange for money.`,`스미스의 틀에서 일은 우리가 돈과 교환하여 견디는 어떤 것이다.`,`스미스식으로 보면 일은 돈을 받는 대가로 참고 견디는 것이다.`],
   [`The more unpleasant the task, the more money you need to pay someone to do it.`,`일이 더 불쾌할수록, 누군가에게 그것을 하게 하려면 더 많은 돈을 지불할 필요가 있다.`,`일이 힘들고 싫을수록 그 일을 시키려면 돈을 더 줘야 한다.`],
   [`And the more tightly you control workers — monitoring them, measuring them, rewarding them for output — the better they will perform.`,`그리고 노동자들을 더 엄격하게 통제할수록 — 그들을 감시하고, 측정하고, 산출물에 대해 보상하면서 — 그들은 더 잘 수행할 것이다.`,`또 직원들을 감시하고, 수치로 재고, 성과에 따라 보상하며 빡빡하게 관리할수록 일을 더 잘한다고 봤다.`]],
   sum:`스미스: 인간은 본래 게으르다 → 일은 돈 때문에 참는 것 → 싫은 일일수록 돈을 더 줘야 하고, 엄격히 통제할수록 성과가 오른다.`,
   ex:[`essentially|본질적으로`,`@Given the choice|(인간들에게) 선택지가 주어지면`,`as little as possible|가능한 한 적게`,`framework|틀, 사고방식`,`endure|견디다`,`in exchange for|~의 대가로`,`unpleasant|불쾌한`,`@tightly|빡세게(엄격하게) — the more tightly 클수록`,`monitor|감시하다`,`output|산출물, 성과`,`@perform|수행하다(→ 성과↑)`],
   gr:[`Given the choice = If they were given the choice (수동 분사구문)`,`he thought: 삽입절`,`something (that) we endure: 목적격 관계대명사 생략`,`The 비교급 ~, the 비교급 …: ~할수록 더 …하다 (The more unpleasant the task (is) — be동사 생략)`,`monitoring / measuring / rewarding: 대시 사이에 들어간 분사구(통제 방법 설명)`]},
  {s:[
   [`This idea became the foundation of industrial capitalism.`,`이 생각은 산업 자본주의의 토대가 되었다.`,`이 생각이 산업 자본주의의 기초가 되었다.`],
   [`It's why factories had time clocks and assembly lines.`,`그것이 공장들이 출퇴근 기록계와 조립 라인을 가졌던 이유이다.`,`공장에 출퇴근 기록기와 조립 라인이 생긴 것도 이 때문이다.`],
   [`It's why offices monitor keystrokes and count calls per hour.`,`그것이 사무실들이 키 입력을 감시하고 시간당 통화 수를 세는 이유이다.`,`회사가 직원이 키보드로 뭘 치는지 감시하고 시간당 통화 수를 세는 것도 이 때문이다.`],
   [`It's why bonuses are tied to metrics.`,`그것이 보너스가 지표에 묶여 있는 이유이다.`,`보너스가 수치 성과에 따라 정해지는 것도 그래서다.`],
   [`The entire architecture of modern work is built on the assumption that you are, at heart, trying to get away with doing as little as possible — and that without the right incentives, you will.`,`현대 일의 전체 구조는 당신이 본심으로는 가능한 한 적게 하고도 무사히 넘어가려 하고 있다는 가정, 그리고 적절한 유인책이 없다면 당신이 그렇게 할 것이라는 가정 위에 세워져 있다.`,`현대의 일터는 통째로 '사람은 속으로는 최대한 덜 일하고 빠져나가려 하고, 제대로 된 보상이 없으면 정말 그렇게 한다'는 가정 위에 지어져 있다.`]],
   sum:`이 생각이 산업 자본주의의 토대가 됨 → 출퇴근 기록기·조립 라인, 키 입력 감시·통화 수 세기, 성과 지표에 묶인 보너스. 현대 일 전체가 '인간은 최소한만 하려 한다'는 가정 위에 서 있다.`,
   ex:[`foundation|토대`,`industrial capitalism|산업 자본주의`,`time clock|출퇴근 기록계`,`assembly line|조립 라인`,`@keystrokes|키보드에 뭘 치는지(키 입력)`,`be tied to|~에 묶여 있다`,`metric|지표, 측정 기준`,`architecture|구조`,`assumption|가정`,`@at heart|진심으로(본심은)`,`get away with|~하고도 무사히 넘어가다`,`incentive|유인책, 보상`],
   gr:[`It's why ~: 그것이 ~하는 이유다 (= That's why)`,`@The entire architecture of modern work(S) is built(V): 주어 architecture가 단수 → is`,`the assumption that A — and that B: 동격 that절 2개 병렬`,`you will (do as little as possible): 반복되는 부분 생략`]},
  {s:[
   [`But here's what Schwartz argues: Smith wasn't discovering a fact about human nature.`,`그러나 여기 슈워츠가 주장하는 것이 있다: 스미스는 인간 본성에 관한 사실을 발견하고 있던 것이 아니었다.`,`하지만 슈워츠의 주장은 이렇다. 스미스는 인간 본성에 대한 사실을 발견한 게 아니었다.`],
   [`He was creating one.`,`그는 하나(그 사실)를 만들어 내고 있었다.`,`그가 그런 본성을 만들어 낸 것이다.`]],
   sum:`슈워츠의 등장: 스미스의 생각은 '사실'이 아니라 그가 만든 가설 — 스미스는 인간 본성을 발견한 게 아니라 만들어 냈다.`,
   ex:[`argue|주장하다`,`human nature|인간 본성`],
   gr:[`what Schwartz argues: 관계대명사 what(~하는 것)`,`one = a fact (앞의 명사 반복 대신 one)`,`was discovering ↔ was creating: 과거진행 대조`]},
  {s:[
   [`When you design a workplace on the assumption that people don't care about their work, people stop caring about their work.`,`사람들이 자신의 일에 관심이 없다는 가정 위에서 일터를 설계하면, 사람들은 자기 일에 관심 갖기를 멈춘다.`,`'사람들은 일에 관심 없다'고 가정하고 일터를 짜면, 사람들은 정말 일에 관심을 끊는다.`],
   [`When you monitor every minute of someone's day, you signal that their judgment can't be trusted.`,`누군가의 하루의 모든 순간을 감시하면, 당신은 그들의 판단이 신뢰될 수 없다는 신호를 보낸다.`,`하루를 1분 단위로 감시하면 '당신의 판단은 못 믿겠다'는 신호를 보내는 셈이다.`],
   [`When you turn a complex job into a set of measurable outputs, you take away the parts of the job that might have been meaningful.`,`복잡한 일을 측정 가능한 산출물의 묶음으로 바꾸면, 당신은 의미 있었을 수도 있는 그 일의 부분들을 빼앗는다.`,`복잡한 일을 숫자로 잴 수 있는 결과물로만 쪼개면, 그 일에서 의미 있을 수 있었던 부분을 없애 버린다.`],
   [`You get exactly what you designed for: disengaged workers, going through the motions.`,`당신은 정확히 당신이 설계한 것을 얻는다: 형식적으로 일하는 무기력한 노동자들을.`,`결국 설계한 그대로의 결과가 나온다. 시늉만 하며 일하는 무기력한 직원들 말이다.`]],
   sum:`관심 없다고 가정하고 설계 → 정말 관심을 끊음 / 1분 단위 감시 → '판단을 못 믿는다'는 신호 / 일을 숫자로 쪼갬 → 의미 있는 부분이 사라짐 ⇒ 설계한 대로 무기력한 노동자가 나온다.`,
   ex:[`on the assumption that|~라는 가정 위에서`,`care about|~에 관심을 갖다`,`@signal|신호를 보내다`,`@their judgment can't be trusted|당신의 판단을 믿을 수 없다`,`turn A into B|A를 B로 바꾸다`,`measurable|측정 가능한`,`@take away|가져가다, 빼앗다`,`go through the motions|시늉만 하다, 형식적으로 하다`],
   gr:[`stop -ing(~하기를 멈추다) vs stop to V(~하려고 멈추다)`,`might have p.p.: ~였을지도 모른다(과거 추측)`,`what you designed for: 관계대명사 what + 전치사 for가 끝에`,`disengaged workers, going through the motions: 분사구가 workers를 설명`]}
 ]},
 {t:`What People Actually Want From Work`, tk:`사람들이 일에서 실제로 원하는 것`, sk:`돈이 전부라면 부자는 일을 그만둬야 하지만 그렇지 않다. 사람들은 의미·성장·자율성·인정을 원한다.`, ps:[
  {s:[
   [`If money were the only reason people work, then people with enough money would stop working entirely.`,`만약 돈이 사람들이 일하는 유일한 이유라면, 충분한 돈을 가진 사람들은 일하는 것을 완전히 그만둘 것이다.`,`돈만이 일하는 이유라면, 돈이 충분한 사람들은 아예 일을 그만둘 것이다.`],
   [`But they don't.`,`그러나 그들은 그러지 않는다.`,`하지만 그렇지 않다.`],
   [`Retirees volunteer.`,`은퇴자들은 자원봉사를 한다.`],
   [`Wealthy people start new businesses.`,`부유한 사람들은 새 사업을 시작한다.`],
   [`Doctors in comfortable practices take on pro bono patients.`,`편안한 진료소에 있는 의사들은 무료 환자들을 맡는다.`,`병원이 넉넉하게 잘되는 의사들도 돈을 받지 않고 환자를 진료한다.`],
   [`Artists create work that no one will ever pay them for.`,`예술가들은 아무도 그들에게 돈을 지불하지 않을 작품을 만든다.`,`예술가는 아무도 돈을 주지 않을 작품도 만든다.`],
   [`Something else is clearly going on.`,`분명히 다른 무언가가 일어나고 있다.`,`분명 돈 말고 다른 무언가가 작용하고 있다.`]],
   sum:`돈이 유일한 이유라면 부자는 일을 그만둬야 하지만 그렇지 않다(은퇴자 봉사, 부자 창업, 의사 무료 진료, 예술가 창작) → 돈 외의 이유가 있다.`,
   ex:[`entirely|완전히`,`retiree|은퇴자`,`volunteer|자원봉사하다`,`wealthy|부유한`,`@comfortable practices|개인 진료를 볼 만큼 편안한 상태의 (병원)`,`take on|(일·사람을) 맡다`,`pro bono|무료의(공익을 위한)`,`go on|일어나다, 벌어지다`],
   gr:[`If S were ~, S would V: 가정법 과거(현재 사실의 반대)`,`the only reason (why) people work: 관계부사 생략`,`they don't (stop working): 대동사`,`work that no one will ever pay them for: 목적격 관계대명사 that + 전치사 for가 끝에 (pay A for B)`]},
  {s:[
   [`Schwartz points to research suggesting that people want several things from work that have nothing to do with money.`,`슈워츠는 사람들이 일로부터 돈과는 아무 관계가 없는 여러 가지 것들을 원한다는 것을 시사하는 연구를 가리킨다.`,`슈워츠는 사람들이 일에서 돈과 상관없는 여러 가지를 원한다는 연구 결과를 근거로 든다.`],
   [`They want to feel that what they do matters — that they are making a difference, however small, to someone or something.`,`그들은 자신이 하는 것이 중요하다고 — 아무리 작더라도 누군가나 무언가에 변화를 만들고 있다고 — 느끼기를 원한다.`,`자기가 하는 일이 중요하다고, 즉 아무리 작아도 누군가에게 또는 무언가에 보탬이 되고 있다고 느끼고 싶어 한다.`],
   [`They want to feel a sense of growth, to be getting better at something over time.`,`그들은 성장감, 즉 시간이 지나면서 무언가를 더 잘하게 되고 있다는 것을 느끼기를 원한다.`,`시간이 갈수록 뭔가를 더 잘하게 되는 성장의 느낌도 원한다.`],
   [`They want some degree of autonomy — to feel that they make decisions, not just follow instructions.`,`그들은 어느 정도의 자율성 — 단지 지시를 따르는 것이 아니라 결정을 내린다고 느끼는 것 — 을 원한다.`,`시키는 대로만 하는 게 아니라 스스로 결정한다는 느낌, 즉 어느 정도의 자율성을 원한다.`],
   [`And they want to feel that the people around them recognize and appreciate what they contribute.`,`그리고 그들은 주변 사람들이 자신이 기여하는 것을 인정하고 고맙게 여긴다고 느끼기를 원한다.`,`그리고 주변 사람들이 자기의 기여를 알아봐 주고 고마워한다고 느끼고 싶어 한다.`]],
   sum:`사람들이 일에서 원하는 4가지(돈과 무관): ① 의미(내 일이 중요하다) ② 성장 ③ 자율성 ④ 인정·감사.`,
   ex:[`point to|~을 가리키다, 근거로 들다`,`@several|여러 가지`,`have nothing to do with|~와 관계없다`,`@matter|중요하다(중요한 일을 하다)`,`make a difference|변화를 가져오다, 보탬이 되다`,`however small|아무리 작더라도`,`@growth|성장`,`@over time|시간이 지나면서(→ 더 잘하고 싶어짐)`,`autonomy|자율성`,`follow instructions|지시를 따르다`,`@recognize|알아봐 주다, 인정하다`,`@appreciate|감사해하다`,`@what they contribute|내가 기여한 것`],
   gr:[`research suggesting that ~: 현재분사 후치 수식(~을 시사하는 연구)`,`several things ... that have nothing to do with: 주격 관계대명사(선행사 things → 복수 have)`,`what they do matters: what절이 주어 → 단수 동사 matters`,`however small (it may be): 양보(아무리 ~해도)`,`make decisions, not just follow instructions: 단지 B가 아니라 A`]},
  {s:[
   [`None of this is idealistic.`,`이 중 어느 것도 이상주의적이지 않다.`,`이건 뜬구름 잡는 이야기가 아니다.`],
   [`Studies of job satisfaction consistently show that meaning and autonomy predict engagement better than salary does, up to a point.`,`직업 만족도에 대한 연구들은, 어느 정도까지는, 의미와 자율성이 급여보다 몰입을 더 잘 예측한다는 것을 일관되게 보여 준다.`,`직업 만족도 연구들을 보면, 월급보다 의미와 자율성이 일에 얼마나 몰입할지를 더 잘 알려 준다(어느 정도 선까지는).`],
   [`Once a person earns enough to meet their basic needs comfortably, more money has very little effect on how much they enjoy or care about their work.`,`일단 사람이 자신의 기본적 필요를 편안하게 충족시킬 만큼 충분히 벌면, 더 많은 돈은 그들이 자기 일을 얼마나 즐기거나 아끼는지에 거의 영향을 미치지 않는다.`,`기본 생활을 넉넉히 할 만큼 벌고 나면, 돈을 더 받아도 일을 즐기거나 아끼는 정도는 거의 달라지지 않는다.`]],
   sum:`이상론이 아니다: 연구 결과 의미·자율성이 급여보다 몰입을 더 잘 예측. 기본 생계가 충족되면 돈을 더 받아도 일에 대한 즐거움·관심은 거의 변하지 않는다.`,
   ex:[`idealistic|이상주의적인`,`job satisfaction|직업 만족도`,`consistently|일관되게`,`predict|예측하다`,`engagement|몰입`,`@salary|급여 — better than salary 돈보다`,`up to a point|어느 정도까지는`,`@earn|(돈을) 벌다`,`meet one's needs|필요를 충족시키다`,`have little effect on|~에 거의 영향이 없다`],
   gr:[`None of this is: none of + 단수(this) → 단수 동사`,`better than salary does: does = predicts engagement (대동사)`,`Once S V: 일단 ~하면(접속사)`,`enough to V: ~할 만큼 충분히`,`how much they enjoy ~: 간접의문문`]},
  {s:[
   [`The philosopher Studs Terkel, who spent years interviewing workers across America, described the desire this way: people don't just want daily bread, they want daily meaning.`,`미국 전역의 노동자들을 인터뷰하며 수년을 보낸 철학자 스터즈 터클은 그 욕구를 이렇게 묘사했다: 사람들은 그저 매일의 빵을 원하는 것이 아니라, 매일의 의미를 원한다.`,`미국 곳곳의 노동자들을 수년간 인터뷰한 스터즈 터클은 이 욕구를 이렇게 표현했다. "사람들은 하루치 빵만이 아니라 하루치 의미를 원한다."`],
   [`They want a calling, not just a job.`,`그들은 단지 직업이 아니라 소명을 원한다.`,`그냥 직장이 아니라 '천직'을 원한다.`]],
   sum:`터클: 사람들은 빵(생계)만이 아니라 매일의 의미를 원한다 — 그냥 직업이 아니라 소명을.`,
   ex:[`describe|묘사하다`,`desire|욕구`,`daily bread|매일의 양식, 생계`,`calling|소명, 천직`],
   gr:[`, who spent ~: 계속적 용법 관계대명사(콤마 뒤에는 that 불가)`,`spend + 시간 + -ing (spent years interviewing)`,`want B, not just A: 단지 A가 아니라 B를 원한다`]}
 ]},
 {t:`A Teacher's Frustration`, tk:`한 교사의 좌절`, sk:`학생을 진심으로 아끼던 교사가 '시험 점수만으로 평가'받자 시험용 수업을 하게 된다 → 인센티브의 역설: 지표는 얻고 의미는 잃는다.`, ps:[
  {s:[
   [`Schwartz offers a simple but devastating example.`,`슈워츠는 단순하지만 충격적인 예를 제시한다.`,`슈워츠는 간단하지만 뼈아픈 예를 든다.`],
   [`Imagine someone who becomes a teacher because they genuinely want to help young people understand the world.`,`젊은이들이 세상을 이해하도록 돕기를 진심으로 원하기 때문에 교사가 되는 누군가를 상상해 보라.`,`아이들이 세상을 이해하도록 돕고 싶어서 진심으로 교사가 된 사람을 떠올려 보자.`],
   [`They care about their students.`,`그들은 자기 학생들을 아낀다.`,`그 교사는 학생들을 아낀다.`],
   [`They think hard about how to make ideas come alive in a classroom.`,`그들은 어떻게 교실에서 생각들을 살아나게 할지에 대해 열심히 생각한다.`,`수업 내용이 교실에서 생생하게 살아나도록 고민한다.`],
   [`They lie awake at night thinking about the kid in the back row who isn't getting it.`,`그들은 이해하지 못하고 있는 뒷줄의 아이에 대해 생각하며 밤에 깨어 누워 있다.`,`뒷자리에서 수업을 못 따라오는 아이 생각에 밤잠을 설친다.`]],
   sum:`진심으로 학생을 돕고 싶어 교사가 된 사람: 학생을 아끼고, 수업을 생생하게 만들려 고민하고, 못 따라오는 아이 걱정에 밤잠을 설친다.`,
   ex:[`@frustration|좌절`,`devastating|충격적인, 엄청난`,`genuinely|진심으로`,`care about|~을 아끼다`,`come alive|살아나다, 생기를 띠다`,`lie awake|잠 못 들고 누워 있다`,`get it|이해하다`],
   gr:[`help + O + 동사원형/to V (help young people understand)`,`make + O + 동사원형 (make ideas come alive): 사역동사`,`how to V: 어떻게 ~할지`,`lie awake ... thinking about: 동시동작 분사구문`,`the kid in the back row who isn't getting it: 주격 관계대명사`]},
  {s:[
   [`Now imagine that this teacher's school introduces a new system: their performance will be evaluated entirely on the basis of their students' standardized test scores.`,`이제 이 교사의 학교가 새 제도를 도입한다고 상상해 보라: 그들의 성과는 전적으로 학생들의 표준화 시험 점수를 근거로 평가될 것이다.`,`그런데 학교가 새 제도를 들여와, 교사 평가를 오직 학생들의 표준화 시험 점수로만 한다고 해 보자.`],
   [`If scores go up, the teacher is doing well.`,`점수가 오르면, 그 교사는 잘하고 있는 것이다.`],
   [`If scores go down, they are not.`,`점수가 내려가면, 그들은 잘하고 있지 않은 것이다.`,`점수가 떨어지면 못하는 교사가 된다.`]],
   sum:`학교가 '학생의 표준화 시험 점수만으로 교사를 평가'하는 제도를 도입 → 점수↑ = 잘하는 교사, 점수↓ = 못하는 교사.`,
   ex:[`introduce|도입하다`,`performance|성과`,`evaluate|평가하다`,`on the basis of|~을 근거로`,`standardized test|표준화 시험`],
   gr:[`will be evaluated: 미래 수동태`,`they are not (doing well): 반복 생략`]},
  {s:[
   [`What happens?`,`무슨 일이 일어나는가?`,`그러면 어떻게 될까?`],
   [`Some teachers simply "teach to the test" — drilling students on the specific formats and question types they will face, at the expense of deeper understanding.`,`일부 교사들은 그저 "시험에 맞춰 가르친다" — 더 깊은 이해를 희생하면서, 학생들이 마주할 구체적인 형식과 문제 유형을 반복 훈련시킨다.`,`어떤 교사들은 그냥 '시험용 수업'을 한다. 깊이 이해시키는 대신, 시험에 나올 형식과 문제 유형만 반복해서 연습시키는 것이다.`],
   [`Not because they want to, but because the system forces them to.`,`그들이 원하기 때문이 아니라, 제도가 그들에게 강요하기 때문이다.`,`원해서가 아니라 제도가 그렇게 만들기 때문이다.`],
   [`The things that originally drew them to teaching — curiosity, creativity, the long slow work of helping a child think — are pushed out of the picture.`,`원래 그들을 가르치는 일로 이끌었던 것들 — 호기심, 창의성, 아이가 생각하도록 돕는 길고 느린 작업 — 은 그림 밖으로 밀려난다.`,`처음에 그들을 교사의 길로 이끌었던 호기심, 창의성, 아이가 스스로 생각하도록 천천히 돕는 일은 뒷전으로 밀려난다.`]],
   sum:`결과: 일부 교사는 깊은 이해 대신 시험 유형만 훈련시키는 '시험용 수업'을 한다(원해서가 아니라 제도 때문). 교사가 된 본래 이유(호기심·창의성·생각하도록 돕기)는 밀려난다.`,
   ex:[`teach to the test|시험에 맞춰 가르치다`,`drill|반복 훈련시키다`,`format|형식`,`face|마주하다`,`at the expense of|~을 희생하여`,`force|강요하다`,`@drew them to teaching|그들이 가르치는 일에 근본적으로 끌렸던 이유`,`curiosity|호기심`,`creativity|창의성`,`be pushed out of the picture|밀려나다, 배제되다`],
   gr:[`drilling students ~: 분사구문(앞 내용을 구체적으로 설명)`,`question types (that) they will face: 목적격 관계대명사 생략`,`want to / forces them to: 대부정사(to 뒤 'teach to the test' 생략)`,`force + O + to V`,`The things(S) that originally drew them to teaching — … — are pushed(V): 주어가 길고 삽입구 → 동사는 복수 are`]},
  {s:[
   [`This is what Schwartz calls the perversity of incentives: when you try to measure and reward one narrow aspect of a complex job, you often destroy the parts of the job that made it worth doing in the first place.`,`이것이 슈워츠가 인센티브의 역설이라고 부르는 것이다: 복잡한 일의 한 가지 좁은 측면을 측정하고 보상하려고 하면, 당신은 종종 애초에 그 일을 할 가치가 있게 만들었던 부분들을 파괴한다.`,`슈워츠는 이것을 '인센티브의 역설(보상의 역효과)'이라고 부른다. 복잡한 일의 좁은 한 면만 재고 보상하려 들면, 그 일을 애초에 할 만한 일로 만들어 주던 부분이 망가진다는 것이다.`],
   [`You get the metric, but you lose the meaning.`,`당신은 지표를 얻지만, 의미를 잃는다.`,`평가(숫자)는 얻지만, 의미는 잃는다.`]],
   sum:`인센티브의 역설(perversity of incentives): 복잡한 일의 좁은 한 면만 측정·보상하면 그 일의 가치 있는 부분이 파괴된다 — 지표는 얻고 의미는 잃는다.`,
   ex:[`perversity|역설, 비뚤어짐`,`incentive|보상, 유인책`,`narrow|좁은`,`aspect|측면`,`destroy|파괴하다`,`worth -ing|~할 가치가 있는`,`in the first place|애초에`,`@You get the metric, but you lose the meaning|평가는 얻지만, 의미는 잃는다`],
   gr:[`what Schwartz calls A: 슈워츠가 A라고 부르는 것`,`make + O + 형용사 (made it worth doing)`,`try to V: ~하려고 애쓰다`]}
 ]},
 {t:`The Question Worth Asking`, tk:`물어볼 가치가 있는 질문`, sk:`'커서 뭐가 되고 싶니?'(직업명)는 잘못된 질문. '어떤 일을, 어떤 조건에서 원하는가?'를 물어야 한다.`, ps:[
  {s:[
   [`Most people, when they are young, are asked some version of the same question: what do you want to be when you grow up?`,`대부분의 사람들은 어릴 때 같은 질문의 어떤 버전을 받는다: 너는 커서 무엇이 되고 싶니?`,`대부분 어릴 때 같은 질문을 여러 버전으로 받는다. "커서 뭐가 되고 싶니?"`],
   [`The question is almost always answered in terms of a job title.`,`그 질문은 거의 항상 직업명의 관점에서 대답된다.`,`대답은 거의 언제나 직업 이름이다.`],
   [`A doctor. An engineer. A designer. A businessperson.`,`의사. 엔지니어. 디자이너. 사업가.`]],
   sum:`어릴 때 늘 받는 질문 '커서 뭐가 되고 싶니?' → 대답은 항상 직업명(의사, 엔지니어…).`,
   ex:[`@some version of the same question|같은 질문을 여러 버전으로`,`grow up|자라다`,`in terms of|~의 관점에서, ~으로`,`job title|직업명, 직함`],
   gr:[`are asked + 질문: 4형식 수동태(ask A B → A is asked B)`,`is answered: 수동태`]},
  {s:[
   [`But Schwartz would argue that the question is the wrong one.`,`그러나 슈워츠는 그 질문이 잘못된 것이라고 주장할 것이다.`,`하지만 슈워츠라면 질문이 잘못됐다고 할 것이다.`],
   [`The job title tells you almost nothing about whether the work will be meaningful.`,`직업명은 그 일이 의미 있을지에 관해 거의 아무것도 말해 주지 않는다.`,`직업 이름만으로는 그 일이 의미 있을지 거의 알 수 없다.`],
   [`A doctor who spends her days rushing through appointments to meet quota targets may be just as disengaged as a factory worker on an assembly line.`,`할당 목표를 채우기 위해 진료 예약들을 서둘러 처리하며 하루하루를 보내는 의사는 조립 라인의 공장 노동자만큼이나 무기력할 수 있다.`,`할당량을 채우려고 환자를 서둘러 보는 의사는 조립 라인의 공장 노동자만큼이나 일에 마음이 없을 수 있다.`],
   [`A teacher who is free to follow his students' curiosity, to go slow when something is hard and fast when something catches fire, may find his work as fulfilling as any work can be.`,`학생들의 호기심을 따라가고, 무언가 어려울 때는 천천히, 무언가에 불이 붙었을 때는 빠르게 갈 자유가 있는 교사는 자기 일이 어떤 일이 그럴 수 있는 만큼이나 성취감을 준다고 여길 수 있다.`,`학생들의 호기심을 따라가며 어려운 대목에선 천천히, 아이들이 불붙었을 땐 빠르게 갈 수 있는 교사는, 자기 일이 더할 나위 없이 보람차다고 느낄 수 있다.`]],
   sum:`슈워츠: 그 질문은 틀렸다. 직업명은 의미 여부를 알려 주지 않는다 — 할당량에 쫓기는 의사는 공장 노동자만큼 무기력할 수 있고, 자유롭게 가르치는 교사는 큰 보람을 느낄 수 있다.`,
   ex:[`@the question is the wrong one|질문이 잘못됐다`,`rush through|서둘러 해치우다`,`appointment|(진료) 예약`,`@quota|할당량`,`target|목표`,`be free to V|자유롭게 ~할 수 있다`,`@go slow when something is hard|어려운 대목에서 천천히 가고`,`@catch fire|불이 붙다 — 무언가 불이 붙었을 때 빠르게`,`fulfilling|성취감을 주는, 보람찬`],
   gr:[`would argue: 추측(~라고 할 것이다)`,`whether ~: ~인지 아닌지(명사절)`,`spend + 시간 + -ing (spends her days rushing)`,`just as 형 as: ~만큼 …한`,`find + O + 형용사 (find his work fulfilling): 5형식`,`as fulfilling as any work can be: 어떤 일 못지않게(최상급 의미)`]},
  {s:[
   [`The better question is not "what do I want to do?" but "what kind of work do I want, and under what conditions?"`,`더 나은 질문은 "나는 무엇을 하고 싶은가?"가 아니라 "나는 어떤 종류의 일을, 그리고 어떤 조건에서 원하는가?"이다.`,`더 좋은 질문은 "뭘 하고 싶지?"가 아니라 "어떤 일을, 어떤 조건에서 하고 싶지?"이다.`],
   [`What would make a day feel worth having lived?`,`무엇이 하루를 살 만한 가치가 있었다고 느끼게 만들까?`,`어떤 일이 내 하루를 보람차다고 느끼게 만들까?`],
   [`What would it mean to feel that the hours spent at work were not simply endured, but used?`,`일터에서 보낸 시간들이 단지 견뎌진 것이 아니라 사용되었다고 느끼는 것은 무엇을 의미할까?`,`일하며 보낸 시간이 그냥 버틴 시간이 아니라 제대로 쓴 시간이라고 느낀다는 건 어떤 걸까?`]],
   sum:`더 나은 질문: '무엇을 하고 싶은가'가 아니라 '어떤 일을, 어떤 조건에서 원하는가'. 하루를 보람차게 만드는 것, 일하는 시간을 '견딘' 게 아니라 '쓴' 시간으로 만드는 것은 무엇인가.`,
   ex:[`condition|조건`,`@What would make a day feel worth having lived?|어떤 일이 내 하루를 보람차다고 느끼게 만들까?`,`endure|견디다`],
   gr:[`not A but B: A가 아니라 B`,`make + O + 동사원형 (make a day feel): 사역동사`,`worth + 동명사(완료형 having lived)`,`it ~ to feel: 가주어 it, 진주어 to부정사`,`the hours (which were) spent at work: 과거분사 후치 수식`,`not simply endured, but used: not A but B (수동 병렬)`]},
  {s:[
   [`These are harder questions.`,`이것들은 더 어려운 질문들이다.`],
   [`They don't have clean answers, and the answers change over time.`,`그것들은 깔끔한 답을 가지고 있지 않고, 그 답은 시간이 지나며 변한다.`,`딱 떨어지는 답도 없고, 답이 시간이 지나며 바뀌기도 한다.`],
   [`But they are the questions that actually matter.`,`그러나 그것들이 실제로 중요한 질문들이다.`],
   [`Work that is adequately compensated is an important social good.`,`적절히 보상받는 일은 중요한 사회적 선이다.`,`적당하게 보상받는 직업은 사회적으로 좋은 것이다.`],
   [`But so is work that is worth doing.`,`그러나 할 가치가 있는 일도 그렇다.`,`하지만 할 가치가 있는 일도 그만큼 중요하다.`],
   [`Half of our waking lives is a terrible thing to waste.`,`우리의 깨어 있는 삶의 절반은 낭비하기에 끔찍한 것이다.`,`깨어 있는 인생의 절반을 낭비하는 건 너무 아까운 일이다.`]],
   sum:`이 질문들은 어렵고 답이 바뀌기도 하지만 정말 중요하다. 적절한 보상도 중요하지만, 할 가치가 있는 일 역시 중요하다 — 깨어 있는 삶의 절반을 낭비해선 안 된다.`,
   ex:[`clean answer|깔끔한 답`,`adequately|적절하게`,`@compensated|보상받는 — 적당하게 보상받는 직업은 사회적으로 좋지만, 그만큼 가치 있는 것도 중요하다`,`social good|사회적 선(이익)`,`worth -ing|~할 가치가 있는`,`waste|낭비하다`],
   gr:[`work that is adequately compensated: 주격 관계대명사 + 수동`,`so is work ~: so + V + S (~도 그렇다) 도치`,`a terrible thing to waste: to부정사의 형용사적 용법`]}
 ]}
 ]
},

B: {
 id:'B', name:'Why Do We Work? (Part B)', tag:'Keynes의 예측 vs 무의미한 일자리(pointless jobs)',
 title:`Why Do We Work?`, sub:`Work is about more than money — but what, exactly, should it be about?`,
 claimK:`기술이 발전했는데도 우리는 존재할 필요도 없는 무의미한 일자리를 만들어 바쁘게 지내고 있고, 이런 일은 사람에게 도덕적 상처를 주므로, '이 일이 꼭 있어야 하는가'를 스스로 물어야 한다.`,
 claimE:`Despite technological progress, we have invented pointless jobs that cause moral injury, so we must ask whether our work really needs to exist.`,
 secs:[
 {t:`On the Phenomenon of Pointless Jobs`, tk:`무의미한 일자리라는 현상에 관하여`, sk:`케인스는 기술 발전으로 주 15시간 근무를 예측했지만 반대로 더 일한다 — 시간을 채우려 필요 없는 일자리를 만들었기 때문.`, ps:[
  {s:[
   [`In 1930, the economist John Maynard Keynes made a prediction.`,`1930년에 경제학자 존 메이너드 케인스는 예측을 했다.`,`1930년, 경제학자 케인스는 하나의 예측을 내놓았다.`],
   [`By the end of the 20th century, he said, technological progress would be so advanced that countries like the United States and Britain would have achieved a 15-hour working week.`,`20세기 말까지, 기술적 진보가 매우 발전되어서 미국과 영국 같은 나라들은 주 15시간 근무를 달성했을 것이라고 그는 말했다.`,`그는 20세기 말이면 기술이 아주 발달해서 미국·영국 같은 나라는 일주일에 15시간만 일하게 될 거라고 했다.`],
   [`There was no reason to think he was wrong.`,`그가 틀렸다고 생각할 이유는 없었다.`,`그의 생각이 틀렸다고 볼 이유는 없었다.`],
   [`We had the technology.`,`우리에게는 기술이 있었다.`],
   [`We had the productivity.`,`우리에게는 생산성이 있었다.`],
   [`All the evidence pointed to a future in which we worked less.`,`모든 증거는 우리가 더 적게 일하는 미래를 가리켰다.`,`모든 증거가 미래엔 덜 일하게 될 거라고 말하고 있었다.`]],
   sum:`기술의 발전으로 주당 15시간만 일하게 될 거란 예상(지금보다↓). 기술·생산성 모두 있었고, 증거도 그 미래를 가리켰다.`,
   ex:[`make a prediction|예측하다`,`@technological progress|기술적인 진보`,`@advanced|(수준이) 높은, 고도로 발달한, 선진적인`,`achieve|달성하다`,`@a 15-hour working week|주당 15시간만 일해도 가능`,`productivity|생산성`,`evidence|증거`,`point to|~을 가리키다`],
   gr:[`@so + 형/부 + that: 너무 ~해서 …하다 (so advanced that ~)`,`would have p.p.: (그때쯤이면) ~했을 것이다`,`a future in which we worked less: 전치사 + 관계대명사(= where)`]},
  {s:[
   [`It didn't happen.`,`그 일은 일어나지 않았다.`,`그런 일은 없었다.`],
   [`In fact, the opposite happened.`,`사실은, 반대가 일어났다.`],
   [`We work more.`,`우리는 더 많이 일한다.`],
   [`The hours haven't shortened.`,`근무 시간은 줄어들지 않았다.`],
   [`The technology has arrived, and it has been used — but not to give us free time.`,`기술은 도래했고, 그것은 사용되어 왔다 — 그러나 우리에게 자유 시간을 주기 위해서는 아니었다.`,`기술이 도래했으나, 우리에게 자유를 주는 데 쓰이진 않았다.`],
   [`Instead, it's been used to figure out new ways to keep us busy.`,`대신에, 그것은 우리를 계속 바쁘게 할 새로운 방법들을 생각해 내는 데 사용되어 왔다.`,`오히려 우리를 계속 바쁘게 만들 새로운 방법을 짜내는 데 쓰였다.`]],
   sum:`기술의 발전은 있었지만 우리를 위한 게 아니었고, 우리는 오히려 더 많이 일하게 됨 — 예측과 정반대.`,
   ex:[`the opposite|반대`,`shorten|줄어들다`,`@figure out|생각해 내다`,`keep A busy|A를 계속 바쁘게 하다`],
   gr:[`has been used / it's been used: 현재완료 수동태`,`to give / to figure out: 목적의 to부정사`,`ways to keep us busy: 형용사적 to부정사 + keep + O + 형용사`]},
  {s:[
   [`Why?`,`왜인가?`,`왜일까?`],
   [`I want to suggest a disturbing answer: because we invented new jobs to fill the time.`,`나는 불안하게 하는 대답을 제안하고 싶다: 우리가 시간을 채우기 위해 새로운 일자리를 발명했기 때문이다.`,`불편한 답을 하나 내놓겠다. 빈 시간을 채우려고 새 직업을 만들어 냈기 때문이다.`],
   [`And many of those jobs, if we're honest, don't really need to exist.`,`그리고 그 일자리들 중 많은 것은, 우리가 솔직하다면, 실제로 존재할 필요가 없다.`,`솔직히 말하면 그중 상당수는 사실 없어도 되는 일이다.`]],
   sum:`왜냐면 시간을 채우기 위해 새로운 직업을 창조했고, 솔직히 그중 상당수는 존재할 필요가 없다.`,
   ex:[`@disturbing|충격적인, 불안감을 주는`,`invent|만들어 내다`,`@fill the time|(빈) 시간을 채우다`,`if we're honest|솔직히 말하면`,`exist|존재하다`],
   gr:[`to fill the time: 목적의 to부정사`,`many of those jobs(S), (if we're honest,) don't need(V): 삽입절`]}
 ]},
 {t:`The Jobs That Weren't Supposed to Appear`, tk:`나타나지 않았어야 할 일자리들`, sk:`마르크스도 예상 못한 사무·관리·행정직의 폭발 → 영국 노동자 37%가 '내 일은 세상에 기여하지 않는다' — 현대 경제의 의미의 위기.`, ps:[
  {s:[
   [`Karl Marx, writing in the 19th century, predicted that automation would eventually eliminate most working-class jobs in manufacturing and agriculture.`,`19세기에 글을 쓴 칼 마르크스는 자동화가 결국 제조업과 농업에서 대부분의 노동 계급 일자리를 없앨 것이라고 예측했다.`,`19세기의 마르크스는 결국 자동화 때문에 공장·농장 노동자 일자리 대부분이 사라질 거라고 예측했다.`],
   [`In broad terms, he was right — those jobs have largely disappeared.`,`넓게 보면, 그는 옳았다 — 그 일자리들은 대부분 사라졌다.`],
   [`But Marx assumed that the workers displaced from factories would either become unemployed or shift into service industries.`,`그러나 마르크스는 공장에서 밀려난 노동자들이 실업자가 되거나 서비스 산업으로 옮겨 갈 것이라고 가정했다.`,`그런데 마르크스는 공장에서 밀려난 사람들이 실업자가 되거나 서비스 산업으로 갈 거라고 생각했다.`]],
   sum:`마르크스: 자동화로 제조·농업 일자리가 사라질 것(맞음). 밀려난 노동자는 실업자가 되거나 서비스업으로 갈 거라고 가정.`,
   ex:[`automation|자동화`,`eventually|결국`,`eliminate|없애다`,`working-class|노동 계급의`,`manufacturing|제조업`,`agriculture|농업`,`in broad terms|대체로, 넓게 보면`,`largely|대부분`,`assume|가정하다`,`displaced|쫓겨난, 밀려난`,`unemployed|실업한`,`@shift into service industries|서비스 산업으로 갈 것이다`],
   gr:[`Karl Marx, (writing in the 19th century,) predicted: 삽입된 분사구 — 주어 Marx, 동사 predicted`,`the workers (who were) displaced from factories: 과거분사 후치 수식`,`either A or B`,`have largely disappeared: 현재완료(결과)`]},
  {s:[
   [`What he didn't predict was the explosion of a whole new category: professional, managerial, clerical, and administrative work.`,`그가 예측하지 못한 것은 완전히 새로운 범주의 폭발이었다: 전문직, 관리직, 사무직, 행정직 일.`,`그가 예상 못한 건 직업의 새로운 분야가 폭발적으로 생긴 것이다 — 전문·관리·사무·행정 일.`],
   [`Not just more service workers, but an entirely new class of people who spend their days in offices, attending meetings, producing reports, managing communications, processing paperwork, and — according to a significant number of surveys — wondering whether any of it actually matters.`,`단지 더 많은 서비스 노동자가 아니라, 사무실에서 회의에 참석하고, 보고서를 만들고, 소통을 관리하고, 서류를 처리하고, 그리고 — 상당수의 설문 조사에 따르면 — 그중 어느 것이라도 실제로 중요한지 궁금해하며 하루하루를 보내는 완전히 새로운 계층의 사람들이.`,`서비스직이 늘어난 정도가 아니라, 사무실에서 회의하고 보고서 쓰고 연락 관리하고 서류 처리하며 하루를 보내면서, 여러 조사에 따르면 '이게 실제로 의미가 있긴 한가' 의문을 품는 완전히 새로운 계층이 생겼다.`]],
   sum:`마르크스가 예상 못한 것: 전문·관리·사무·행정직이라는 완전히 새로운 범주의 폭발. 이들은 회의·보고서·서류로 하루를 보내며 그 일이 정말 의미 있는지 의문을 품는다.`,
   ex:[`@What he didn't predict|직업의 새로운 분야가 생길 거라는 예상은 X`,`explosion|폭발적 증가`,`category|범주`,`managerial|관리의`,`clerical|사무의`,`administrative|행정의`,`class|계층`,`attend|참석하다`,`paperwork|서류 작업`,`a significant number of|상당수의`,`@wondering whether any of it actually matters|실제로 의미가 있는지는 알 수 없는(의문을 품는)`],
   gr:[`What he didn't predict(S) was(V): what절 주어 → 단수 동사`,`not just A, but B`,`spend + 시간 + -ing (attending / producing / managing / processing / wondering 병렬)`,`whether ~: ~인지 아닌지`]},
  {s:[
   [`In 2015, a poll in the UK found that 37 percent of British workers believed their job made no meaningful contribution to the world.`,`2015년 영국의 한 여론 조사는 영국 노동자의 37퍼센트가 자신의 일이 세상에 의미 있는 기여를 하지 않는다고 믿는다는 것을 발견했다.`,`2015년 영국 조사에서 직장인 37%가 자기 일이 세상에 의미 있는 기여를 전혀 하지 않는다고 답했다.`],
   [`Other surveys in other countries have found similar results.`,`다른 나라들의 다른 설문 조사들도 비슷한 결과를 발견했다.`],
   [`More than a third of working people, when asked honestly, suspect that the world would be no worse off if their job simply ceased to exist.`,`일하는 사람들의 3분의 1 이상이, 솔직하게 질문받았을 때, 자신의 일이 그냥 존재하기를 멈춘다 해도 세상이 조금도 더 나빠지지 않을 것이라고 생각한다.`,`일하는 사람 셋 중 한 명 넘게, 솔직히 물으면 자기 일이 없어져도 세상은 하나도 나빠지지 않을 거라고 생각한다.`]],
   sum:`2015년 영국 조사: 37%가 자기 일이 세상에 의미 있는 기여를 안 한다고 믿음. 다른 나라도 비슷 — 3분의 1 이상이 '내 일이 없어져도 세상은 그대로'라고 생각.`,
   ex:[`poll|여론 조사`,`make a contribution to|~에 기여하다`,`similar|비슷한`,`a third|3분의 1`,`suspect|~이라고 생각하다(의심하다)`,`be no worse off|조금도 더 나빠지지 않다`,`cease to V|~하기를 멈추다`],
   gr:[`found that ~ believed (that) ~: 명사절 that(생략)`,`when (they are) asked: 접속사 + 분사 (주어+be 생략)`,`would be ~ if ... ceased: 가정법 과거`]},
  {s:[
   [`This is not a small thing.`,`이것은 작은 일이 아니다.`],
   [`This is a crisis of meaning at the heart of modern economic life.`,`이것은 현대 경제생활의 중심에 있는 의미의 위기이다.`,`이것은 현대 경제생활의 핵심에 자리한 의미의 위기다.`]],
   sum:`이건 작은 문제가 아니라 현대 경제생활 한가운데의 '의미의 위기'다.`,
   ex:[`crisis|위기`,`@at the heart of|~의 핵심에`],
   gr:[`a crisis of meaning (that is) at the heart of ~: 전치사구가 뒤에서 수식`]}
 ]},
 {t:`What Makes a Job Pointless?`, tk:`무엇이 일을 무의미하게 만드는가?`, sk:`무의미한 일 ≠ 나쁜 일. 하는 사람조차 필요 없다고 아는 일 — 3유형: flunkies, box tickers, taskmasters.`, ps:[
  {s:[
   [`Let me be precise about what I'm talking about.`,`내가 말하고 있는 것에 대해 정확하게 하겠다.`,`내가 말하는 게 뭔지 정확히 해 두자.`],
   [`A pointless job — what I've called a "bullshit job" — is not the same as a bad job.`,`무의미한 일 — 내가 "쓸데없는 일(bullshit job)"이라고 불러 온 것 — 은 나쁜 일과 같지 않다.`,`무의미한 일, 내가 '쓸데없는 일(bullshit job)'이라고 불러 온 일은 '나쁜 일'과 다르다.`],
   [`A bad job is one that is unpleasant, dangerous, or poorly paid.`,`나쁜 일이란 불쾌하거나, 위험하거나, 보수가 적은 일이다.`],
   [`Garbage collectors, farmworkers, and home care aides often have bad jobs: the work is hard, the pay is low, and the conditions can be miserable.`,`쓰레기 수거원, 농장 노동자, 재가 요양 보호사들은 종종 나쁜 일을 가진다: 일은 힘들고, 보수는 낮고, 환경은 비참할 수 있다.`,`쓰레기 수거원, 농장 노동자, 재가 요양 보호사는 흔히 나쁜 일을 한다. 힘들고, 돈은 적고, 환경은 열악할 수 있다.`],
   [`But these jobs are not pointless.`,`그러나 이 일들은 무의미하지 않다.`],
   [`They are clearly, obviously necessary.`,`그것들은 분명히, 명백히 필요하다.`],
   [`Remove them, and society would notice immediately.`,`그것들을 없애라, 그러면 사회는 즉시 알아차릴 것이다.`,`이 직업이 사라지면, 사회는 즉시 알아차릴 것이다.`]],
   sum:`무의미한 일 ≠ 나쁜 일. 나쁜 일(불쾌·위험·저임금: 쓰레기 수거원, 농장 노동자, 요양 보호사)은 힘들어도 분명히 필요하다 — 없어지면 사회가 바로 안다.`,
   ex:[`precise|정확한`,`pointless|무의미한`,`the same as|~와 같은`,`poorly paid|보수가 적은`,`garbage collector|쓰레기 수거원`,`home care aide|재가 요양 보호사`,`miserable|비참한, 열악한`,`obviously|명백히`,`@Remove them, and society would notice immediately|직업이 사라지면, 사회는 즉시 알아차릴 것이다`],
   gr:[`Let me V: ~하겠다(~하게 해 달라)`,`what I've called ~: 관계대명사 what(삽입)`,`one that is ~: one = a job, 주격 관계대명사`,`명령문, and S V: ~해라, 그러면 …할 것이다`]},
  {s:[
   [`A pointless job is something different.`,`무의미한 일은 다른 무언가이다.`],
   [`It's a job that the person doing it secretly suspects — or openly knows — doesn't need to be done.`,`그것은 그 일을 하는 사람이 몰래 의심하는 — 혹은 공공연히 아는 — 해질 필요가 없는 일이다.`,`그 일을 하는 사람 자신이 속으로 '이거 안 해도 되는 일 아닌가' 의심하거나, 대놓고 그렇다고 아는 일이다.`],
   [`A job where the main activity is to appear busy rather than to accomplish anything.`,`주된 활동이 무언가를 성취하는 것이라기보다 바빠 보이는 것인 일.`,`뭘 이루기보다 바빠 보이는 게 주 업무인 일.`],
   [`A job that exists largely to justify its own existence.`,`주로 그 자체의 존재를 정당화하기 위해 존재하는 일.`,`자기 존재를 정당화하려고 있는 일(= 존재할 이유가 없는 일).`]],
   sum:`무의미한 일 = 하는 사람 스스로 필요 없다고 의심하거나 아는 일 / 성취보다 바빠 보이는 게 목적인 일 / 자기 존재를 정당화하려고 존재하는 일.`,
   ex:[`@the person doing it|일을 하고 있는 사람(S) — suspects(V)`,`secretly|속으로, 몰래`,`openly|공공연히`,`appear busy|바빠 보이다`,`rather than|~라기보다`,`accomplish|성취하다`,`@justify its own existence|존재할 이유가 없는 = 무의미한`],
   gr:[`@a job that [the person doing it secretly suspects] doesn't need to be done: 관계대명사 that + 삽입절(S suspects) → that이 doesn't need의 주어`,`the person doing it: 현재분사 후치 수식`,`need to be done: 수동 부정사`,`A rather than B (to appear / to accomplish 병렬)`]},
  {s:[
   [`I've identified several common types.`,`나는 몇 가지 흔한 유형을 확인했다.`,`나는 흔한 유형 몇 가지를 찾아냈다.`],
   [`There are the "flunkies" — people who exist primarily to make their superiors look or feel important.`,`"아첨꾼들"이 있다 — 주로 자기 상사들을 중요해 보이거나 중요하다고 느끼게 만들기 위해 존재하는 사람들.`,`① '들러리(flunkies)' — 상사를 중요해 보이게, 또는 중요하다고 느끼게 해 주려고 있는 사람들.`],
   [`Receptionists who receive almost no visitors.`,`방문객을 거의 받지 않는 접수원들.`,`손님이 거의 오지 않는 접수원.`],
   [`Personal assistants whose managers don't really need assistance.`,`그들의 관리자가 실제로 도움을 필요로 하지 않는 개인 비서들.`,`상사가 딱히 도움이 필요 없는 개인 비서.`],
   [`Then there are "box tickers" — employees whose job is to demonstrate that an organization is doing something it may not actually be doing.`,`그 다음엔 "체크 표시자들"이 있다 — 조직이 실제로는 하고 있지 않을 수도 있는 무언가를 하고 있다는 것을 보여 주는 것이 일인 직원들.`,`② '형식적 체크 담당(box tickers)' — 조직이 실제로 하는지도 모르는 일을 하고 있는 것처럼 보여 주는 직원들.`],
   [`A person who designs surveys about resident satisfaction in a care home, spending so much time on survey design that they never actually organize any activities for the residents.`,`요양원에서 거주자 만족도에 관한 설문을 설계하는 사람, 설문 설계에 너무 많은 시간을 써서 거주자들을 위한 어떤 활동도 실제로 준비하지 않는 사람.`,`요양원 입주자 만족도 설문을 만드는 데 시간을 다 써서, 정작 입주자를 위한 활동은 하나도 못 여는 사람(설계에 시간 쓰느라 실행은 X).`],
   [`Then there are "taskmasters" — people whose entire role is to manage other people who could manage themselves perfectly well, or to assign tasks that don't need to be done.`,`그 다음엔 "감독관들"이 있다 — 스스로를 완벽하게 잘 관리할 수 있는 다른 사람들을 관리하거나, 할 필요가 없는 일을 할당하는 것이 역할의 전부인 사람들.`,`③ '감독관(taskmasters)' — 스스로 충분히 관리하는 사람들을 관리하거나, 안 해도 될 일을 배정하는 게 일의 전부인 사람들.`]],
   sum:`무의미한 일의 3유형: ① flunkies(들러리: 상사를 중요해 보이게 — 손님 없는 접수원, 도움 필요 없는 상사의 비서) ② box tickers(하는 척 보여 주기 — 설문 설계만 하고 활동은 안 여는 요양원 직원) ③ taskmasters(스스로 잘하는 사람 관리, 불필요한 일 배정).`,
   ex:[`identify|찾아내다, 확인하다`,`@flunkies|① 유형: 그들의 상사의 들러리`,`primarily|주로`,`superior|상사`,`receptionist|접수원`,`@personal assistant|개인 비서`,`@box tickers|② 유형: 조직이 실제로 하고 있는지 모르는 일을 하는 것처럼 보여 주는 사람`,`demonstrate|보여 주다, 증명하다`,`resident satisfaction|거주자 만족도`,`care home|요양원`,`@spending so much time on survey design|설계에 시간 쓰느라 실행은 X`,`@taskmasters|③ 유형: 스스로를 충분히 관리하는 사람들을 관리하는 사람`,`assign|할당하다`],
   gr:[`make + O + 동사원형 (make their superiors look or feel important): 사역동사`,`whose + 명사: 소유격 관계대명사 (whose managers / whose job / whose entire role)`,`something (that) it may not actually be doing: 목적격 관계대명사 생략`,`spending so much time ... that ~: 분사구문 + so ~ that(결과)`,`to manage ~, or to assign ~: be동사 보어 to부정사 병렬`]},
  {s:[
   [`These categories are not obscure edge cases.`,`이 범주들은 모호한 예외적 사례가 아니다.`,`이 유형들은 잘 알려지지 않은 드문 예외가 아니다.`],
   [`They describe a significant portion of the modern white-collar workforce.`,`그것들은 현대 사무직 노동력의 상당 부분을 묘사한다.`,`현대 사무직 노동자의 상당 부분이 여기에 해당한다.`]],
   sum:`이 유형들은 드문 예외가 아니라 현대 사무직의 상당 부분이다.`,
   ex:[`@obscure|모호한, 알려지지 않은`,`edge case|극단적 사례, 예외`,`@significant portion|상당 부분`,`white-collar|사무직의`,`workforce|노동력`],
   gr:[]}
 ]},
 {t:`The Moral Injury of Pointless Work`, tk:`무의미한 노동이 초래하는 도덕적 상처`, sk:`무의미한 일은 심리적 해를 준다(우울·냉소·무기력·쓸모없음). 좋은 보수·전문성으로 위장돼 벗어나기 어렵고, 정작 필요한 일은 가장 적게 보상받는다.`, ps:[
  {s:[
   [`Here is what I find most troubling about this phenomenon: it isn't just a waste of time.`,`여기 내가 이 현상에 대해 가장 곤란하다고 여기는 것이 있다: 그것은 단지 시간 낭비가 아니다.`,`이 현상에서 내가 가장 걱정스럽게 보는 점은, 이것이 그냥 시간 낭비로 끝나지 않는다는 것이다.`],
   [`It causes real psychological harm.`,`그것은 실제 심리적 해를 일으킨다.`,`실제로 마음에 상처를 준다.`]],
   sum:`무의미한 일은 단순한 시간 낭비가 아니라 실제 심리적 해를 끼친다.`,
   ex:[`@moral injury|도덕적 상처`,`troubling|곤란한, 걱정스러운`,`phenomenon|현상`,`psychological|심리적인`,`harm|해`],
   gr:[`what I find most troubling: find + O + 형용사 (목적어가 what으로 앞에 나감)`]},
  {s:[
   [`Human beings are not designed to be purposeless.`,`인간은 목적 없이 있도록 설계되어 있지 않다.`,`인간은 목적 없이 살도록 만들어지지 않았다.`],
   [`We need to feel that what we do matters.`,`우리는 우리가 하는 것이 중요하다고 느낄 필요가 있다.`,`우리는 내가 하는 일이 중요하다고 느껴야 한다.`],
   [`We need to feel that our effort and our time connect to something beyond ourselves — a product that someone uses, a person who is helped, a problem that is solved.`,`우리는 우리의 노력과 시간이 우리 자신을 넘어선 무언가 — 누군가가 쓰는 제품, 도움을 받는 사람, 해결되는 문제 — 와 연결된다고 느낄 필요가 있다.`,`내 노력과 시간이 나를 넘어선 무언가, 즉 누군가 쓰는 물건이나 도움받는 사람, 해결된 문제와 이어진다고 느껴야 한다.`],
   [`When that connection is absent, something goes wrong.`,`그 연결이 없을 때, 무언가가 잘못된다.`,`그 연결이 없으면 문제가 생긴다.`],
   [`People become depressed, cynical, and disengaged.`,`사람들은 우울하고, 냉소적이고, 무기력해진다.`],
   [`They feel, in a word that's hard to shake, useless.`,`그들은, 떨쳐 내기 어려운 한 단어로 말하자면, 쓸모없다고 느낀다.`,`한마디로, 쉽게 떨쳐 버리기 힘든 말 — '쓸모없다'고 스스로 느낀다.`]],
   sum:`인간은 내 일이 중요하고 나 너머의 무언가(제품·사람·문제 해결)와 연결된다고 느껴야 한다. 그 연결이 없으면 우울·냉소·무기력 → 스스로 '쓸모없다'고 느낀다.`,
   ex:[`purposeless|목적 없는`,`beyond|~을 넘어선`,`@that connection|= 앞 두 문장 [We need to feel ~ solved.]의 내용`,`@absent|없는, 부재한`,`go wrong|잘못되다`,`depressed|우울한`,`@cynical|냉소적인`,`@disengaged|무기력한(풀린)`,`@in a word|한마디로 말해서`,`@hard to shake|쉽게 떨쳐 버리기 힘든 ⇒ useless를 강조`,`useless|쓸모없는`],
   gr:[`be designed to V: ~하도록 설계되다`,`what we do matters: what절 주어 + 단수 동사`,`a product that someone uses / a person who is helped / a problem that is solved: 관계사절 3개 병렬`,`feel + 형용사(useless) — 사이에 삽입구 in a word that's hard to shake`]},
  {s:[
   [`The cruelest part is that many pointless jobs come with good salaries and comfortable conditions.`,`가장 잔인한 부분은 많은 무의미한 일들이 좋은 급여와 편안한 조건을 동반한다는 것이다.`,`가장 고통스러운 점은, 무의미한 직업 상당수에 좋은 월급과 편한 근무 조건이 딸려 있다는 것이다.`],
   [`You have a nice office and a decent income and the outward markers of success — and yet you spend your days pretending to work, shuffling papers that no one will read, attending meetings that resolve nothing.`,`당신은 좋은 사무실과 괜찮은 소득과 성공의 외적 표지들을 가지고 있다 — 그런데도 당신은 일하는 척하고, 아무도 읽지 않을 서류를 뒤적이고, 아무것도 해결하지 못하는 회의에 참석하면서 나날을 보낸다.`,`멋진 사무실, 괜찮은 수입, 겉으로 보기엔 성공한 것 같은 모습을 다 갖췄지만, 정작 하루 종일 일하는 척하며 아무도 안 읽을 서류를 뒤적이고 결론 없는 회의에 앉아 있다.`],
   [`The meaninglessness is dressed up in the language of professionalism, which makes it harder to name and harder to escape.`,`그 무의미함은 전문성의 언어로 치장되는데, 그것이 그것(무의미함)을 이름 붙이기 더 어렵게, 그리고 벗어나기 더 어렵게 만든다.`,`이 무의미함은 '전문적'이라는 말로 위장되어 있어서, 내 일이 무의미하다고 이름 붙이기도 어렵고, 그 상태에서 벗어나기도 어려워진다.`]],
   sum:`가장 잔인한 점: 무의미한 일에는 좋은 월급·편한 조건이 딸려 있다. 겉으로는 성공한 것 같지만 일하는 척, 서류 뒤적이기, 결론 없는 회의로 하루를 보낸다. 무의미함이 '전문성'으로 위장되어 이름 붙이기도, 벗어나기도 어렵다.`,
   ex:[`@cruelest|가장 잔인한, 고통스러운`,`@come with|~이 딸려 있다 (무의미한 직업 특징)`,`@decent|괜찮은(수준·질)`,`income|수입`,`@outward|표면상의`,`@the outward markers of success|겉으로 보기에는 성공한 것처럼`,`and yet|그런데도`,`@pretend to V|~인 척하다`,`@shuffle|만지작거리다, 뒤적거리다`,`resolve|해결하다`,`meaninglessness|무의미함`,`@be dressed up in|~으로 위장되다(치장되다)`,`professionalism|전문성`,`name|이름 붙이다`,`escape|벗어나다`],
   gr:[`The cruelest part is that ~: 보어 명사절 that`,`spend + 시간 + -ing (pretending / shuffling / attending 병렬)`,`papers that no one will read: 목적격 관계대명사 / meetings that resolve nothing: 주격`,`@, which: 앞 문장 전체를 받는 계속적 용법(= and it) — 콤마 뒤 that 불가`,`makes it(= 무의미함) harder to name: make + O + 형용사 + to V(~하기에 더 어렵게)`]},
  {s:[
   [`Meanwhile, the jobs that do obviously matter — nurses, teachers, farmworkers, sanitation workers, carers — are often precisely the jobs that are paid the least and respected the least.`,`한편, 명백히 중요한 일들 — 간호사, 교사, 농장 노동자, 환경미화원, 돌봄 노동자 — 은 종종 정확히 가장 적게 보수를 받고 가장 적게 존중받는 일들이다.`,`한편, 정말 중요한 일인 간호사·교사·농장 노동자·환경미화원·돌봄 노동자는 오히려 돈도 가장 적게 받고 존중도 가장 덜 받는 경우가 많다.`],
   [`There is something deeply inverted about this.`,`여기에는 깊이 뒤집힌 무언가가 있다.`,`여기엔 심하게 뒤바뀐 무언가가 있다.`],
   [`The more clearly a job benefits other people, the less, it seems, you can expect to be compensated for it.`,`일이 더 분명하게 다른 사람들에게 이익을 줄수록, 당신이 그것에 대해 보상받으리라 기대할 수 있는 것은 더 적은 듯하다.`,`남에게 도움이 되는 게 분명한 일일수록, 그 대가는 오히려 덜 받는 것 같다.`]],
   sum:`한편, 정말 필요한 일(간호사·교사·농장 노동자·환경미화원·돌봄 노동자)은 보수도 존중도 가장 적다 — 남에게 도움이 될수록 보상은 적어지는 뒤집힌 구조.`,
   ex:[`@meanwhile|한편, 그 동안에`,`@sanitation workers|환경미화원 (sanitation: 위생 시설 관리)`,`carer|돌봄 노동자`,`precisely|정확히`,`respect|존중하다`,`@deeply inverted|심하게 뒤바뀐`,`benefit|이익을 주다`,`@compensate|보상하다`],
   gr:[`do obviously matter: 강조의 do`,`the jobs that are paid the least: 주격 관계대명사 + 수동 + 최상급 부사`,`The 비교급 ~, the 비교급 …: ~할수록 더 …하다 (it seems 삽입)`,`expect to be compensated for: 수동 부정사`]}
 ]},
 {t:`The Question No One Asks at Career Day`, tk:`진로의 날에 아무도 묻지 않는 질문`, sk:`진로 질문은 흥미·적성·급여뿐. 정말 물어야 할 질문은 '이 일이 꼭 있어야 하는가' — 우리의 바쁨이 의미 있는지는 각자 답해야 한다.`, ps:[
  {s:[
   [`When you are young and choosing a career, the questions you're asked are usually about interest, aptitude, and salary.`,`당신이 어리고 진로를 선택하고 있을 때, 당신이 받는 질문들은 보통 흥미, 적성, 그리고 급여에 관한 것이다.`,`어려서 진로를 고를 때 듣는 질문은 대개 흥미, 적성, 연봉에 관한 것이다.`],
   [`What are you good at?`,`너는 무엇을 잘하니?`],
   [`What do you enjoy?`,`너는 무엇을 즐기니?`],
   [`What does it pay?`,`그것은 얼마를 주니?`,`돈은 얼마나 버니?`],
   [`These are reasonable questions.`,`이것들은 합리적인 질문들이다.`]],
   sum:`진로를 고를 때의 질문은 흥미·적성·급여(무엇을 잘하나? 무엇을 즐기나? 얼마 버나?) — 합리적인 질문들이다.`,
   ex:[`@Career Day|진로의 날`,`career|진로, 직업`,`aptitude|적성`,`be good at|~을 잘하다`,`reasonable|합리적인`],
   gr:[`the questions (that) you're asked(S) are(V): 목적격 관계대명사 생략 + 4형식 수동, 주어 복수 → are`]},
  {s:[
   [`But there is a question that is almost never asked: does this job need to exist?`,`그러나 거의 결코 질문되지 않는 질문이 있다: 이 일은 존재할 필요가 있는가?`,`그런데 거의 아무도 묻지 않는 질문이 있다. '이 직업이 꼭 있어야 하는가?'`],
   [`Does it contribute something real to the world, or does it primarily serve to generate paperwork, justify budgets, and signal activity?`,`그것은 세상에 실제적인 무언가를 기여하는가, 아니면 주로 서류 작업을 만들어 내고, 예산을 정당화하고, 활동을 신호하는 역할을 하는가?`,`세상에 실질적인(의미 있는) 가치를 만드는가, 아니면 주로 서류를 만들고 예산을 정당화하고 '일하고 있다'는 생색을 내는 데 쓰이는가?`]],
   sum:`아무도 묻지 않는 질문: '이 직업이 꼭 있어야 하나?' — 세상에 실질적 가치를 주나, 아니면 서류·예산 정당화·보여 주기용인가?`,
   ex:[`@does this job need to exist?|꼭 있어야 하는 직업인가`,`@contribute something real to the world|세상에 실질적인(의미 있는) 가치를 만들다`,`primarily|주로`,`serve to V|~하는 역할을 하다`,`@generate paperwork|서류 작업을 만들다`,`@budget|예산 — justify budgets 예산을 정당화`,`@signal activity|활동한다는 신호 → 일하고 있다는 보여 주기식 / 생색내기`],
   gr:[`a question that is almost never asked: 주격 관계대명사 + 수동`,`serve to generate, (to) justify, and (to) signal: to부정사 병렬`]},
  {s:[
   [`This is not a comfortable question.`,`이것은 편안한 질문이 아니다.`,`이건 마음 편한 질문이 아니다.`],
   [`It's also not a question with an easy answer — the line between a meaningful job and a pointless one is not always obvious from the outside, or even from the inside.`,`그것은 또한 쉬운 답이 있는 질문도 아니다 — 의미 있는 일과 무의미한 일 사이의 경계는 밖에서도, 심지어 안에서도 항상 분명한 것은 아니다.`,`답이 쉬운 질문도 아니다. 의미 있는 일과 무의미한 일의 경계는 밖에서 보든 안에서 보든 늘 분명하지는 않다.`],
   [`But I think it's the question that most honestly gets at what work is for.`,`그러나 나는 그것이 일이 무엇을 위한 것인지에 가장 솔직하게 다가가는 질문이라고 생각한다.`,`그래도 이것이 일이 왜 존재하는지를 가장 솔직하게 파고드는 질문이라고 생각한다.`]],
   sum:`편하지도, 답이 쉽지도 않은 질문(의미 있는 일과 무의미한 일의 경계는 밖에서도 안에서도 흐릿) — 하지만 일의 목적을 가장 솔직하게 묻는 질문이다.`,
   ex:[`@comfortable|편안한`,`the line between A and B|A와 B 사이의 경계`,`obvious|분명한`,`@from the outside|밖에서 보든`,`@from the inside|안에서 보든`,`get at|~을 파악하다, 파고들다`,`what work is for|일이 무엇을 위한 것인지`],
   gr:[`a pointless one: one = job`,`not always: 부분 부정(항상 ~한 것은 아니다)`,`the question that most honestly gets at ~: 주격 관계대명사`,`what work is for: 간접의문문(전치사 for가 끝에)`]},
  {s:[
   [`We have built an economy that produces an enormous amount of work.`,`우리는 엄청난 양의 일을 만들어 내는 경제를 구축해 왔다.`,`우리는 수많은 일자리를 만드는 경제 시스템을 구축해 왔다.`],
   [`What we have been slower to ask is whether that work is worth doing — whether it contributes something real to human life, or whether it simply fills the time between birth and death with the performance of busyness.`,`우리가 묻는 데 더 느렸던 것은 그 일이 할 가치가 있는지 — 그것이 인간의 삶에 실제적인 무언가를 기여하는지, 아니면 그저 출생과 죽음 사이의 시간을 바쁨의 연기로 채우는지 — 이다.`,`그런데 우리는 그 일이 할 가치가 있는지, 즉 인간의 삶에 진짜 보탬이 되는지 아니면 태어나서 죽을 때까지의 시간을 '바쁜 척'으로 채울 뿐인지는 잘 묻지 않았다.`]],
   sum:`우리는 엄청난 일자리를 만드는 경제를 만들었지만, 그 일이 할 가치가 있는지(삶에 보탬이 되나, 바쁜 척으로 시간만 채우나)는 잘 묻지 않았다.`,
   ex:[`@build|구축하다`,`@economy|경제 시스템`,`@an enormous amount of work|엄청난 양의 일 ⇒ 수많은 일자리`,`be slow to V|~하는 데 느리다`,`worth -ing|~할 가치가 있는`,`performance|연기, 보여 주기`,`busyness|바쁨`],
   gr:[`What we have been slower to ask(S) is(V) whether ~: what절 주어 + whether절 보어`,`whether A — whether B, or whether C: 병렬`,`fill A with B: A를 B로 채우다`]},
  {s:[
   [`Keynes thought we would be free by now.`,`케인스는 우리가 지금쯤 자유로울 것이라고 생각했다.`,`케인스는 우리가 지금쯤 자유로워질 거라고 예측했다.`],
   [`Instead, we are busier than ever.`,`대신에, 우리는 그 어느 때보다 바쁘다.`,`그러나 우리는 어느 때보다 바쁘다.`],
   [`Whether that busyness adds up to anything is a question each of us has to answer for ourselves.`,`그 바쁨이 무언가로 귀결되는지는 우리 각자가 스스로 답해야 하는 질문이다.`,`그 바쁨이 의미 있는 결과로 이어지는지는 우리 각자가 스스로 답해야 하는 질문이다.`]],
   sum:`케인스의 예상과 달리 우리는 어느 때보다 바쁘다. 그 바쁨이 의미 있는지는 각자 스스로 답해야 한다.`,
   ex:[`by now|지금쯤`,`@instead|대신에 ⇒ 그러나`,`@busier than ever|어느 때보다 바쁜`,`add up to|~이 되다, ~로 귀결되다`,`for oneself|스스로`],
   gr:[`@(Whether that busyness adds up to anything)(S) is(V): whether절이 주어 → 단수 동사`,`a question (that) each of us has to answer: each of us → 단수 has`,`비교급 + than ever: 그 어느 때보다 ~한`]}
 ]}
 ]
},

F: {
 id:'F', name:'What Does Your Food Say About You?', tag:'음식 윤리: 동물 · 환경 · 노동',
 title:`What Does Your Food Say About You?`, sub:`Food choices are never just about food.`,
 claimK:`우리의 모든 음식 선택에는 동물·환경·노동에 대한 가치관이 반영되므로 우리는 음식 윤리에서 벗어날 수 없으며(중립적인 접시는 없다), 내 선택이 무엇을 옳다고 여기는지 스스로 물어야 한다.`,
 claimE:`Every food choice reflects values about animals, the planet, and workers, so we cannot opt out of food ethics — there is no neutral plate.`,
 secs:[
 {t:`Every Bite Is a Choice — But Whose?`, tk:`한 입 한 입이 선택이다 — 그런데 누구의 선택인가?`, sk:`식판 위 평범한 선택에도 맛·습관이 아니라 가치관이 작동한다. 음식 윤리 = 동물·지구·사람에게 도덕적으로 좋은 선택이란 무엇인가.`, ps:[
  {s:[
   [`You are standing in the cafeteria.`,`당신은 구내식당에 서 있다.`],
   [`In front of you: a tray of grilled chicken, a bowl of rice, a carton of milk, and a piece of fruit.`,`당신 앞에는: 구운 닭고기 한 접시, 밥 한 그릇, 우유 한 팩, 그리고 과일 한 조각.`,`눈앞의 식판에는 구운 닭고기, 밥 한 공기, 우유 한 팩, 과일 한 조각이 있다.`],
   [`You pick what looks good, what you're used to, or maybe what's cheapest.`,`당신은 좋아 보이는 것, 익숙한 것, 혹은 아마도 가장 싼 것을 고른다.`,`맛있어 보이는 것, 먹어 본 적 있는(익숙한) 것, 아니면 제일 싼 걸 고른다.`],
   [`You eat.`,`당신은 먹는다.`],
   [`You move on.`,`당신은 넘어간다.`,`그리고 그냥 지나간다.`]],
   sum:`구내식당에서 맛있어 보이거나, 익숙하거나, 싼 음식을 고르고 먹고 지나간다.`,
   ex:[`@Every Bite Is a Choice|한 입 한 입이 선택이다`,`cafeteria|구내식당`,`tray|쟁반, 식판`,`grilled|구운`,`@a carton of milk|우유 한 팩`,`@be used to N|~에 익숙하다(먹어 본 적 있는)`,`move on|넘어가다`],
   gr:[`what looks good / what you're used to / what's cheapest: 관계대명사 what 3개 병렬`,`be used to + 명사(~에 익숙하다) vs used to V(~하곤 했다)`]},
  {s:[
   [`Simple, right?`,`간단하다, 그렇지?`,`간단하지 않은가?`]],
   sum:`간단해 보인다?`, ex:[], gr:[]},
  {s:[
   [`Not quite.`,`꼭 그렇지는 않다.`],
   [`The moment you chose the chicken and left the tofu, or drank the milk and skipped the orange juice, you made a series of decisions that — whether you realized it or not — were shaped by values.`,`당신이 닭고기를 고르고 두부를 남긴 순간, 혹은 우유를 마시고 오렌지 주스를 건너뛴 순간, 당신은 — 당신이 그것을 깨달았든 아니든 — 가치관에 의해 형성된 일련의 결정을 내렸다.`,`닭고기를 고르고 두부를 남긴 순간, 혹은 우유를 마시고 오렌지 주스를 건너뛴 순간, 당신은 알든 모르든 가치관이 반영된 여러 결정을 내린 것이다.`],
   [`Not just taste. Not just habit. Values.`,`단지 맛이 아니다. 단지 습관이 아니다. 가치관이다.`,`맛 때문만도, 습관 때문만도 아니다. 바로 가치관이다.`]],
   sum:`꼭 그렇진 않다. 무엇을 고르고 무엇을 남긴 순간, 알든 모르든 가치관이 만든 결정을 내린 것 — 맛·습관만이 아니라 가치관.`,
   ex:[`@The moment|~하는 순간 (= as soon as, ~하자마자)`,`tofu|두부`,`skip|건너뛰다`,`@a series of|일련의 + 복수명사`,`realize|깨닫다`,`shape|형성하다`,`value|가치관`],
   gr:[`The moment S V, S V: ~하는 순간 (접속사처럼 쓰임)`,`@decisions (that 주관대) ... were shaped by values: 주격 관계대명사 + 수동`,`whether ~ or not: ~이든 아니든 (대시 사이 삽입)`,`@대시(—) 필기 정정: 필기엔 'en dash = 부가설명·삽입구 / em dash = 범위'라고 되어 있는데 실제로는 반대예요. 긴 em dash(—)가 부가설명·삽입구, 짧은 en dash(–)가 범위(예: 20–28℃).`]},
  {s:[
   [`This might sound like an overstatement.`,`이것은 과장처럼 들릴 수도 있다.`],
   [`After all, eating is one of the most ordinary things humans do.`,`결국, 먹는 것은 인간이 하는 가장 평범한 것들 중 하나이다.`,`어쨌든 먹는 건 사람이 하는 가장 평범한 일 중 하나니까.`],
   [`We eat because we're hungry.`,`우리는 배가 고파서 먹는다.`],
   [`We eat because it's lunchtime.`,`우리는 점심시간이라서 먹는다.`],
   [`We eat because something smells good.`,`우리는 무언가 좋은 냄새가 나서 먹는다.`],
   [`But food scholars and ethicists argue that underneath these everyday moments, something much deeper is always at work.`,`그러나 음식 학자들과 윤리학자들은 이런 일상적인 순간들 아래에 훨씬 더 깊은 무언가가 항상 작동하고 있다고 주장한다.`,`하지만 음식 학자와 윤리학자들은 이런 일상적인 순간 밑에서 훨씬 깊은 무언가가 늘 작용하고 있다고 말한다.`]],
   sum:`과장 같아 보일 수 있다 — 먹는 건 배고파서, 점심시간이라, 냄새가 좋아서 하는 평범한 일. 하지만 학자들은 그 밑에서 더 깊은 무언가가 늘 작동한다고 말한다.`,
   ex:[`@overstatement|과장 ↔ understatement 절제된 표현`,`after all|어쨌든, 결국`,`ordinary|평범한`,`@food scholars|음식 학자`,`@ethicists|윤리학자`,`underneath|~의 아래에`,`@at work|작동하는(작용하는)`],
   gr:[`one of the most + 형용사 + 복수명사`,`things (that) humans do: 목적격 관계대명사 생략`,`much + 비교급(much deeper): 비교급 강조(훨씬)`]},
  {s:[
   [`Ethics is the branch of philosophy concerned with questions of right and wrong, good and bad.`,`윤리학은 옳고 그름, 좋음과 나쁨의 질문들과 관련된 철학의 분야이다.`,`윤리학은 옳고 그름, 선과 악을 다루는 철학의 한 갈래다.`],
   [`And food ethics asks: what does it mean to make a good food choice?`,`그리고 음식 윤리는 묻는다: 좋은 음식 선택을 한다는 것은 무엇을 의미하는가?`,`음식 윤리는 이렇게 묻는다. 좋은 음식 선택이란 무엇일까?`],
   [`Not just nutritionally good — but morally good.`,`단지 영양적으로 좋은 것이 아니라 — 도덕적으로 좋은 것.`,`영양적으로만이 아니라 도덕적으로 좋은 선택 말이다.`],
   [`Good for animals. Good for the planet. Good for the people who grew, picked, and transported your food before it reached your plate.`,`동물에게 좋은. 지구에게 좋은. 당신의 음식이 접시에 도달하기 전에 그것을 재배하고, 따고, 운송한 사람들에게 좋은.`,`동물에게 좋고, 지구에 좋고, 음식이 내 접시에 오기까지 그것을 기르고 따고 나른 사람들에게 좋은 선택.`]],
   sum:`윤리학 = 옳고 그름을 다루는 철학. 음식 윤리는 묻는다: 좋은 음식 선택이란? — 영양뿐 아니라 도덕적으로 좋은 것: 동물·지구·음식을 기르고 따고 나른 사람들에게 좋은 선택.`,
   ex:[`ethics|윤리학`,`@branch of philosophy|철학의 가지(분야)`,`@concerned with|~와 관련된`,`@right and wrong|옳고 그름(선과 악)`,`nutritionally|영양적으로`,`morally|도덕적으로`,`@planet|지구`,`pick|따다`,`@transport|운송하다`],
   gr:[`the branch (which is) concerned with ~: 과거분사 후치 수식`,`what does it mean to make ~?: 가주어 it, 진주어 to부정사`,`not just A — but B`,`@the people (who 주관대) grew, picked, and transported: 동사 3개 병렬`]},
  {s:[
   [`When you look at eating this way, the cafeteria tray becomes something more complicated.`,`당신이 먹는 것을 이런 방식으로 볼 때, 구내식당 식판은 더 복잡한 무언가가 된다.`,`먹는 일을 이렇게 보면, 식판은 훨씬 복잡한 것이 된다.`],
   [`And more interesting.`,`그리고 더 흥미로운 (무언가가).`,`그리고 더 흥미로워진다.`]],
   sum:`이렇게 보면 식판은 더 복잡하고 더 흥미로운 것이 된다.`,
   ex:[`@complicated|복잡한`],
   gr:[`something + 형용사(more complicated): -thing은 형용사가 뒤에서 꾸민다`]}
 ]},
 {t:`The Vegetarian Question`, tk:`채식주의 질문`, sk:`고기를 먹을까? 채식(동물 고통 반대)도, 육식(잡식 동물·잘 기른 동물)도 모두 가치관에 근거한 윤리적 입장이다.`, ps:[
  {s:[
   [`Let's start with a question that divides a lot of people: Should we eat meat?`,`많은 사람들을 나누는 질문으로 시작해 보자: 우리는 고기를 먹어야 하는가?`,`사람들 의견이 크게 갈리는 질문부터 보자. 고기를 먹어야 할까?`]],
   sum:`의견이 갈리는 질문: 고기를 먹어야 하나?`,
   ex:[`divide|나누다, 의견을 갈라놓다`],
   gr:[`@a question (that divides: S V): 주격 관계대명사 that + 동사 divides(선행사 단수)`]},
  {s:[
   [`Most people who don't eat meat will tell you it isn't only about taste.`,`고기를 먹지 않는 대부분의 사람들은 그것이 단지 맛에 관한 것이 아니라고 당신에게 말할 것이다.`,`고기를 안 먹는 사람 대부분은 맛 때문만은 아니라고 말할 것이다.`],
   [`They'll say something about the suffering of animals in factory farms — the cramped cages, the shortened lives, the industrial process that turns a living creature into a product.`,`그들은 공장식 농장에서의 동물들의 고통 — 비좁은 우리, 단축된 삶, 살아 있는 생명체를 제품으로 바꾸는 산업적 과정 — 에 대해 무언가를 말할 것이다.`,`그들은 공장식 축산의 동물 고통 — 비좁은 우리, 짧아진 수명, 살아 있는 생물을 생산품으로 바꾸는 공정 — 을 이야기할 것이다.`],
   [`For them, choosing not to eat meat is a moral stance: they believe it is wrong to cause unnecessary pain to animals, and they believe that the modern meat industry causes exactly that.`,`그들에게 고기를 먹지 않기로 선택하는 것은 도덕적 입장이다: 그들은 동물에게 불필요한 고통을 주는 것이 잘못되었다고 믿고, 현대 육류 산업이 정확히 그것을 일으킨다고 믿는다.`,`그들에게 고기를 안 먹는 건 도덕적 입장이다. 동물에게 쓸데없는 고통을 주는 건 잘못인데, 현대 육류 산업이 바로 그런 고통을 준다고 믿기 때문이다.`]],
   sum:`채식하는 사람들: 맛 때문만이 아니라 공장식 농장의 동물 고통(비좁은 우리, 짧은 수명, 생명 → 상품) 때문 → 고기를 안 먹는 건 도덕적 입장.`,
   ex:[`suffering|고통`,`@factory farm|공장식 농장`,`cramped|비좁은`,`cage|우리`,`shortened|단축된`,`industrial|산업의`,`@living creature|살아 있는 생물 → 생산품(product)`,`turn A into B|A를 B로 바꾸다`,`moral stance|도덕적 입장`,`unnecessary|불필요한`],
   gr:[`@Most people (who don't eat meat) will tell: 관계절이 주어를 꾸밈, 동사는 will tell`,`@the industrial process (that 주관대) turns ~`,`choosing not to eat meat(S) is(V): 동명사 주어 + to부정사 부정(not to V)`,`@it(가S) is wrong to cause(진S)`,`@that = unnecessary pain to animals`]},
  {s:[
   [`Now, you might disagree.`,`이제, 당신은 동의하지 않을 수도 있다.`,`물론 당신은 반대할 수도 있다.`],
   [`You might argue that humans are omnivores — biologically designed to eat meat — and that there is nothing unethical about it.`,`당신은 인간이 잡식 동물 — 생물학적으로 고기를 먹도록 설계된 — 이고, 그것에 대해 비윤리적인 것은 아무것도 없다고 주장할 수도 있다.`,`인간은 원래 고기를 먹도록 생물학적으로 만들어진 잡식 동물이고, 고기를 먹는 건 전혀 비윤리적이지 않다고 주장할 수 있다.`],
   [`You might believe that a well-raised animal, given space and a decent life before slaughter, poses no ethical problem.`,`당신은 도살 전에 공간과 괜찮은 삶이 주어진, 잘 길러진 동물은 어떤 윤리적 문제도 제기하지 않는다고 믿을 수도 있다.`,`도축 전까지 넓은 공간에서 괜찮은 삶을 누린 동물이라면 윤리적으로 문제없다고 볼 수도 있다.`],
   [`These are also defensible positions.`,`이것들 또한 옹호할 수 있는 입장이다.`,`이 역시 충분히 일리 있는 입장이다.`]],
   sum:`반대 입장: 인간은 잡식 동물(고기를 먹도록 생물학적으로 설계)이라 비윤리적이지 않다 / 잘 기른 동물은 윤리적 문제가 없다 — 이것도 옹호할 수 있는 입장.`,
   ex:[`disagree|동의하지 않다`,`@omnivore|잡식 동물 (ex. carnivore 육식 동물)`,`biologically|생물학적으로`,`unethical|비윤리적인`,`well-raised|잘 길러진`,`@decent|괜찮은`,`slaughter|도살`,`@pose a problem|문제를 제기하다`,`defensible|옹호할 수 있는`,`position|입장`],
   gr:[`argue that A — and that B: that절 2개 병렬`,`@it = eating meat`,`a well-raised animal, (given space ~ slaughter,) poses: 삽입된 수동 분사구 — 주어 animal, 동사 poses`]},
  {s:[
   [`The point isn't which view is correct.`,`요점은 어느 관점이 옳은가가 아니다.`,`핵심은 어느 쪽이 옳으냐가 아니다.`],
   [`The point is that both positions — eating meat and not eating it — are grounded in values about how animals should be treated, what our obligations to other living creatures are, and what kind of world we want to live in.`,`요점은 두 입장 모두 — 고기를 먹는 것과 먹지 않는 것 — 동물이 어떻게 대우받아야 하는지, 다른 생명체에 대한 우리의 의무가 무엇인지, 그리고 우리가 어떤 종류의 세상에서 살고 싶은지에 대한 가치관에 근거한다는 것이다.`,`핵심은, 고기를 먹든 안 먹든 두 입장 모두 동물을 어떻게 대해야 하는지, 다른 생명에게 우리가 어떤 의무가 있는지, 어떤 세상에서 살고 싶은지에 대한 가치관에 뿌리를 두고 있다는 점이다.`],
   [`The moment you bring those questions into your food choices, you are doing ethics.`,`당신이 그런 질문들을 당신의 음식 선택으로 가져오는 순간, 당신은 윤리를 하고 있는 것이다.`,`이런 질문을 음식 선택에 끌어들이는 순간, 당신은 윤리를 행하고 있는 것이다.`],
   [`Even if you've never thought of it that way.`,`비록 당신이 그것을 그런 식으로 생각해 본 적이 없더라도.`,`그렇게 생각해 본 적이 한 번도 없더라도 말이다.`]],
   sum:`핵심은 어느 쪽이 옳은지가 아니라, 두 입장 모두 가치관(동물 대우, 생명에 대한 의무, 원하는 세상)에 근거한다는 것. 그런 질문을 음식 선택에 가져오는 순간 이미 윤리를 하고 있다.`,
   ex:[`view|관점`,`@be grounded in|~에 기반을 두다`,`treat|대우하다`,`@obligation|의무`,`@do ethics|윤리를 행하다`,`even if|비록 ~일지라도`],
   gr:[`which view is correct: 간접의문문`,`how ~ / what ~ / what kind of ~: about의 목적어인 간접의문문 3개 병렬`,`@The moment (you bring those questions into your food choices,) you are doing ethics: 'The moment S V' 부사절`,`@it = eating / food choice`]}
 ]},
 {t:`The Planet on Your Plate`, tk:`당신 접시 위의 지구`, sk:`음식의 환경 발자국은 거대하다(소고기 > 닭고기 > 채소·곡물). 지역 음식·식물성 단백질 선택도, 그에 대한 반론도 모두 가치관을 반영한다.`, ps:[
  {s:[
   [`Consider another angle.`,`또 다른 관점을 고려해 보라.`,`다른 각도에서도 보자.`],
   [`The food on your plate didn't appear out of nowhere.`,`당신 접시 위의 음식은 난데없이 나타나지 않았다.`,`접시 위 음식은 하늘에서 뚝 떨어진 게 아니다.`],
   [`It was grown somewhere, using land, water, and energy.`,`그것은 땅, 물, 에너지를 사용하여 어딘가에서 재배되었다.`],
   [`It was transported — possibly thousands of miles.`,`그것은 운송되었다 — 아마도 수천 마일을.`,`어쩌면 수천 마일을 이동해 왔다.`],
   [`It was packaged, refrigerated, processed.`,`그것은 포장되고, 냉장되고, 가공되었다.`]],
   sum:`접시 위 음식은 난데없이 생기지 않았다 — 땅·물·에너지로 재배되고, 수천 마일 운송되고, 포장·냉장·가공되었다.`,
   ex:[`angle|관점, 각도`,`@appear out of nowhere|난데없이 나타나다`,`transport|운송하다`,`package|포장하다`,`refrigerate|냉장하다`,`@processed|가공된`],
   gr:[`@The food on your plate = It (다음 문장들의 주어)`,`was grown / was transported / was packaged: 과거 수동태`,`using land, water, and energy: 분사구문(수단)`]},
  {s:[
   [`The environmental footprint of what we eat is enormous.`,`우리가 먹는 것의 환경 발자국은 거대하다.`,`우리가 먹는 음식이 남기는 환경 발자국은 엄청나다.`],
   [`Research consistently shows that beef production, for example, generates significantly more greenhouse gas emissions per kilogram than chicken, and far more than vegetables or grains.`,`연구는 예를 들어 소고기 생산이 킬로그램당 닭고기보다 상당히 더 많은, 그리고 채소나 곡물보다는 훨씬 더 많은 온실가스 배출량을 만들어 낸다는 것을 일관되게 보여 준다.`,`연구에 따르면 소고기는 1kg당 온실가스를 닭고기보다 훨씬 많이, 채소나 곡물보다는 비교도 안 되게 많이 배출한다.`],
   [`A burger doesn't just require a cow — it requires enormous quantities of water, vast tracts of land (often cleared forests), and significant fossil fuel energy.`,`버거 하나는 단지 소 한 마리를 필요로 하는 것이 아니다 — 그것은 막대한 양의 물, 광대한 토지(종종 개간된 숲), 그리고 상당한 화석 연료 에너지를 필요로 한다.`,`버거 하나에는 소만 드는 게 아니라 엄청난 물, 넓은 땅(흔히 숲을 밀어낸 땅), 많은 화석 연료 에너지가 든다.`]],
   sum:`먹는 것의 환경 발자국은 거대 — 소고기는 kg당 닭고기보다 온실가스가 훨씬 많고 채소·곡물보다는 더욱 많다. 버거 하나에 막대한 물·땅(숲 개간)·화석 연료가 든다.`,
   ex:[`@environmental footprint|탄소(환경) 발자국 → 우리의 섭취로 인해 발생하는 탄소 발자국은 거대함`,`@enormous|거대한`,`consistently|일관되게`,`@generate|생산하다, 발생시키다`,`significantly|상당히`,`greenhouse gas emissions|온실가스 배출(량)`,`grain|곡물`,`require|필요로 하다`,`vast tracts of land|광대한 토지`,`cleared forests|개간된(벌채된) 숲`,`@fossil fuel|화석 연료`],
   gr:[`what we eat: 관계대명사 what`,`The environmental footprint(S) ... is(V): 주어 footprint 단수`,`@소고기 > 닭고기: significantly / far + 비교급(more) — 비교급 강조`,`not just A — B: A뿐만 아니라 B`]},
  {s:[
   [`When someone buys locally grown vegetables instead of imported beef, or chooses plant-based protein for environmental reasons, they are making a choice that reflects a set of values: that we have responsibilities toward the natural world, that short-term convenience is not worth long-term environmental damage, that what feels normal to us is not automatically sustainable.`,`누군가가 수입 소고기 대신 지역에서 재배된 채소를 사거나, 환경적 이유로 식물성 단백질을 선택할 때, 그들은 일련의 가치관을 반영하는 선택을 하고 있는 것이다: 우리가 자연 세계에 대한 책임이 있다는 것, 단기적 편리함이 장기적인 환경 피해만큼의 가치가 없다는 것, 우리에게 평범하게 느껴지는 것이 자동으로 지속 가능하지는 않다는 것.`,`수입 소고기 대신 지역 채소를 사거나 환경을 위해 식물성 단백질을 고르는 사람은 가치관이 반영된 선택을 하는 것이다. 우리는 자연에 책임이 있고, 당장의 편리함이 장기적 환경 피해를 감수할 만큼 가치 있지는 않으며, 우리에게 익숙한 것이 당연히 지속 가능한 건 아니라는 가치관 말이다.`]],
   sum:`지역 채소·식물성 단백질을 고르는 사람은 가치관(자연에 대한 책임, 단기 편리함 < 장기 환경, 익숙함 ≠ 지속 가능)을 반영한 선택을 하는 것이다.`,
   ex:[`locally grown|지역에서 재배된`,`imported|수입된`,`@plant-based protein|식물성 단백질`,`reflect|반영하다`,`a set of|일련의`,`responsibility|책임`,`short-term|단기의`,`convenience|편리함`,`be worth N|~의 가치가 있다`,`@normal|평범한`,`@automatically|당연하게(자동적으로)`,`sustainable|지속 가능한`],
   gr:[`@a choice (that reflects a set of values): 가치가 반영된 선택 — 주격 관계대명사`,`values: that A, that B, that C — 콜론 뒤 동격 that절 3개`,`@short-term convenience(S) is(V) not worth ~`,`what feels normal to us(S) is(V): what절 주어`]},
  {s:[
   [`But again, someone might push back.`,`그러나 다시, 누군가는 반박할 수도 있다.`,`하지만 이번에도 반박하는 사람이 있을 수 있다.`],
   [`They might argue that local food isn't always more sustainable than it seems, or that individual food choices are a tiny fraction of total emissions and we should focus on industrial policy instead.`,`그들은 지역 음식이 보이는 것보다 항상 더 지속 가능한 것은 아니라거나, 개인의 음식 선택은 전체 배출량의 아주 작은 부분이고 우리는 대신 산업 정책에 집중해야 한다고 주장할 수도 있다.`,`지역 음식이 생각만큼 늘 친환경적이진 않다거나, 개인의 음식 선택은 전체 배출량의 아주 작은 일부라서 차라리 산업 정책에 집중해야 한다고 말할 수 있다.`],
   [`These are legitimate counterarguments — and they, too, reflect a set of values about individual responsibility versus systemic change.`,`이것들은 정당한 반론이다 — 그리고 그것들 또한 개인의 책임 대 체계적 변화에 관한 일련의 가치관을 반영한다.`,`이것도 타당한 반론이고, 이 반론 역시 '개인의 선택 vs 체계적 변화' 중 무엇을 중시하느냐는 가치관을 담고 있다.`]],
   sum:`반박: 지역 음식이 늘 더 지속 가능하진 않다 / 개인 선택은 배출량의 극히 일부, 산업 정책이 중요 → 정당한 반론이지만 이것도 '개인 책임 vs 체계적 변화'라는 가치관을 반영한다.`,
   ex:[`@push back|반박하다`,`a tiny fraction of|~의 아주 작은 일부`,`emissions|배출량`,`industrial policy|산업 정책`,`@legitimate|적합한, 정당한`,`counterargument|반론`,`@individual responsibility versus systemic change|개인의 선택 vs 체계적 변화`],
   gr:[`argue that A, or that B: that절 병렬`,`not always: 부분 부정`,`they, too, reflect: too 삽입(그것들도 역시)`]}
 ]},
 {t:`Justice at the Table`, tk:`식탁 위의 정의`, sk:`덜 주목받는 세 번째 차원: 음식 뒤의 저임금·이주 노동자. 공정 무역은 윤리적 동기의 선택이지만, 순진하다는 반론도 있다 — 양쪽 다 윤리적 주장.`, ps:[
  {s:[
   [`There's a third dimension of food ethics that tends to get less attention: the people behind our food.`,`덜 주목받는 경향이 있는 음식 윤리의 세 번째 차원이 있다: 우리 음식 뒤에 있는 사람들.`,`음식 윤리에는 상대적으로 관심을 덜 받는 세 번째 측면이 있다. 바로 우리 음식 뒤에 있는 사람들이다.`]],
   sum:`덜 주목받는 세 번째 차원 = 음식 뒤의 사람들(노동자).`,
   ex:[`dimension|차원, 측면`,`tend to V|~하는 경향이 있다`,`attention|관심, 주목`],
   gr:[`@a third dimension of food ethics (that ~): 주격 관계대명사 — 선행사 dimension(단수) → tends`]},
  {s:[
   [`In most wealthy countries, the people who pick fruits and vegetables, process meat, and pack grocery shelves are among the lowest-paid workers in the economy.`,`대부분의 부유한 나라에서, 과일과 채소를 따고, 고기를 가공하고, 식료품 선반을 채우는 사람들은 경제에서 가장 낮은 보수를 받는 노동자들에 속한다.`,`부유한 나라 대부분에서 과일·채소를 따고, 고기를 가공하고, 마트 진열대를 채우는 사람들은 가장 적게 버는 노동자에 속한다.`],
   [`Many are migrants.`,`많은 이들이 이주민이다.`],
   [`Many work in unsafe conditions.`,`많은 이들이 안전하지 않은 환경에서 일한다.`],
   [`Many are not covered by basic labor protections.`,`많은 이들이 기본적인 노동 보호를 받지 못한다.`],
   [`The food they produce ends up being cheap for consumers — partly because their labor is so cheap.`,`그들이 생산하는 음식은 결국 소비자에게 저렴해진다 — 부분적으로는 그들의 노동이 매우 싸기 때문에.`,`그들이 만든 음식이 소비자에게 싼 건, 그들의 노동이 너무 저렴하기 때문이기도 하다.`]],
   sum:`부유한 나라에서 과일·채소 수확, 고기 가공, 진열을 하는 사람들은 최저임금 노동자에 속한다 — 이주민 다수, 위험한 환경, 기본 노동 보호 X. 음식이 싼 이유 중 하나는 그들의 노동이 싸기 때문.`,
   ex:[`wealthy|부유한`,`process|가공하다`,`grocery|식료품`,`@lowest-paid|저임금의 (저임금 노동자)`,`@migrant|이민자, 이주 노동자`,`@unsafe conditions|근무 환경↓ (위험한 환경)`,`@be covered by basic labor protections|기본적인 노동 보호를 받다 (→ not: 보호 X)`,`end up -ing|결국 ~하게 되다`,`partly|부분적으로`,`@their labor is so cheap|그들의 노동이 저렴해서`],
   gr:[`@the people (who pick ~, process ~, and pack ~)(S) are(V): 관계절 속 동사 3개 병렬, 주어 people → are`,`among + 최상급: 가장 ~한 것들 중 하나`,`The food (that) they produce: 목적격 관계대명사 생략`,`end up + -ing`]},
  {s:[
   [`When people buy Fair Trade coffee or chocolate — products certified to guarantee that farmers received a fair wage — they are making an economic choice with an ethical motivation: they believe that the low price of a cup of coffee should not come at the expense of a farmer's dignity.`,`사람들이 공정 무역 커피나 초콜릿 — 농부들이 공정한 임금을 받았음을 보장하도록 인증된 제품 — 을 살 때, 그들은 윤리적 동기를 가진 경제적 선택을 하고 있다: 그들은 커피 한 잔의 낮은 가격이 농부의 존엄성을 희생시켜서는 안 된다고 믿는다.`,`공정 무역 커피·초콜릿(농부가 정당한 임금을 받았음을 보증하는 인증 제품)을 사는 사람들은 윤리적 동기에서 경제적 선택을 하는 것이다. 커피 한 잔이 싸다고 해서 농부의 존엄성이 희생되어선 안 된다고 믿기 때문이다.`]],
   sum:`공정 무역 제품(농부의 공정 임금을 인증)을 사는 것 = 윤리적 동기의 경제적 선택: 싼 커피값이 농부의 존엄성을 대가로 해선 안 된다.`,
   ex:[`@Fair Trade|공정 무역`,`@certified|인증된`,`@guarantee|보장하다(보상하도록)`,`fair wage|공정한 임금`,`@motivation|동기`,`@come at the expense of|~을 대가로 하다, ~을 희생하다`,`@dignity|존엄성`],
   gr:[`products (which are) certified to guarantee ~: 과거분사 후치 수식 + to부정사`,`should not: 의무의 부정(~해서는 안 된다)`]},
  {s:[
   [`Is this naive?`,`이것은 순진한가?`,`이건 순진한 생각일까?`],
   [`Some economists would say yes — that market dynamics are more complex, and that Fair Trade doesn't always deliver what it promises.`,`일부 경제학자들은 그렇다고 말할 것이다 — 시장 역학은 더 복잡하고, 공정 무역이 항상 그것이 약속한 것을 전달하지는 않는다고.`,`일부 경제학자는 그렇다고 할 것이다. 시장의 역학은 더 복잡해서 공정 무역이 늘 약속대로 되는 건 아니라고.`],
   [`Others argue that individual consumer choices can signal values to corporations and governments.`,`다른 이들은 개인 소비자 선택이 기업과 정부에 가치관의 신호를 보낼 수 있다고 주장한다.`,`반면 개인의 소비 선택이 기업과 정부에 '우리는 이런 가치를 중시한다'는 신호를 줄 수 있다고 보는 사람들도 있다.`],
   [`Here again, both sides of the debate are making ethical arguments.`,`여기서도 다시, 논쟁의 양측 모두 윤리적 주장을 하고 있다.`,`여기서도 양쪽 모두 윤리적인 주장을 하고 있는 것이다.`]],
   sum:`Some: 순진하다 — 시장 역학은 복잡하고 공정 무역이 늘 약속대로 작동하진 않음 / Others: 개인 소비가 기업·정부에 가치관의 신호를 보냄 → 양쪽 다 윤리적 주장.`,
   ex:[`@naive|순진한`,`economist|경제학자`,`@dynamics|역학`,`complex|복잡한`,`@deliver what it promises|약속한 대로 전달하다(→ 항상 그렇진 X)`,`@signal|(V) 신호를 보내다`,`@corporation|기업`,`@government|정부`,`debate|논쟁`],
   gr:[`@Some ~ / Others ~: 일부는 ~, 다른 이들은 ~`,`say yes — that A, and that B: that절 병렬`,`not always: 부분 부정`,`what it promises: 관계대명사 what`]}
 ]},
 {t:`The Unavoidable Conclusion`, tk:`피할 수 없는 결론`, sk:`우리는 음식 윤리에서 빠져나올 수 없다 — 생각 없이 먹는 것도 '편리함 우선'이라는 선택. 중립적인 접시는 없다. '이 선택이 내가 옳다고 믿는 것에 대해 무엇을 말하나?'를 묻자.`, ps:[
  {s:[
   [`Here is what all of these examples point toward: we cannot opt out of food ethics.`,`여기에 이 모든 예들이 가리키는 것이 있다: 우리는 음식 윤리에서 빠져나갈 수 없다.`,`이 모든 예시가 가리키는 결론은 하나다. 우리는 음식 윤리에서 빠져나올 수 없다.`],
   [`We can choose not to think about it.`,`우리는 그것에 대해 생각하지 않기로 선택할 수 있다.`,`음식 윤리에 대해 생각하지 않기로 할 수는 있다.`],
   [`We can eat on autopilot, responding only to hunger, habit, and price.`,`우리는 배고픔, 습관, 가격에만 반응하면서 자동 조종 상태로 먹을 수 있다.`,`배고픔·습관·가격에만 반응하며 아무 생각 없이(의식 없이) 먹을 수도 있다.`],
   [`But even that is a choice — a choice to prioritize convenience over other considerations.`,`그러나 그것조차 하나의 선택이다 — 다른 고려 사항들보다 편리함을 우선시하는 선택.`,`하지만 그것조차 하나의 선택, 즉 다른 것보다 편리함을 우선시하는 선택이다.`],
   [`And that choice, too, reflects values.`,`그리고 그 선택 또한 가치관을 반영한다.`,`그리고 그 선택에도 가치관이 담겨 있다.`]],
   sum:`결론: 음식 윤리에서 빠져나갈 수 없다. 생각 없이 배고픔·습관·가격대로 먹어도, 그것조차 '편리함을 우선시하는' 선택이고 가치관을 반영한다.`,
   ex:[`@Here is what all of these examples point toward|이 모든 예시가 가리키는 결론은 하나다`,`@opt out of|~에서 빠져나오다 ↔ opt in 참여하다`,`@it = 윤리|(We can choose not to think about it.)`,`@on autopilot|의식 없이, 자동적으로`,`respond to|~에 반응하다`,`@prioritize|우선시하다`,`@prioritize A over B|A를 B보다 우선시하다`,`consideration|고려 사항`],
   gr:[`what all of these examples point toward: 관계대명사 what + 전치사 toward가 끝에`,`choose not to V: to부정사 부정`,`responding only to ~: 동시동작 분사구문`,`a choice to prioritize: 형용사적 to부정사`]},
  {s:[
   [`There is no neutral plate.`,`중립적인 접시는 없다.`],
   [`Every meal is embedded in a web of relationships — between humans and animals, between consumers and workers, between our appetites and the health of the planet.`,`모든 식사는 관계의 그물망 — 인간과 동물 사이, 소비자와 노동자 사이, 우리의 식욕과 지구의 건강 사이 — 속에 박혀 있다.`,`모든 식사는 인간과 동물, 소비자와 노동자, 우리의 식욕과 지구의 건강 사이의 관계망 속에 놓여 있다.`],
   [`Whether we acknowledge these relationships or ignore them, they exist.`,`우리가 이 관계들을 인정하든 무시하든, 그것들은 존재한다.`]],
   sum:`중립적인 접시는 없다. 모든 식사는 인간–동물, 소비자–노동자, 식욕–지구 건강의 관계망 속에 있고, 인정하든 무시하든 그 관계는 존재한다.`,
   ex:[`@neutral|중립적인 (There is no neutral plate: 중립적인 접시는 없다)`,`be embedded in|~에 박혀 있다, 깊이 자리하다`,`a web of|~의 그물망`,`@appetite|식욕`,`@the health of the planet|지구의 건강`,`@acknowledge|인정하다`,`ignore|무시하다`],
   gr:[`Every + 단수명사 + 단수동사(is)`,`between A and B`,`Whether A or B: A든 B든(양보)`]},
  {s:[
   [`So the next time you're standing in front of a menu, a supermarket shelf, or a cafeteria tray, it might be worth asking: not just what do I want, but what does this choice say about what I think is right?`,`그러니 다음에 당신이 메뉴, 슈퍼마켓 선반, 혹은 구내식당 식판 앞에 서 있을 때, 물어볼 가치가 있을지도 모른다: 단지 내가 무엇을 원하는가가 아니라, 이 선택이 내가 옳다고 생각하는 것에 대해 무엇을 말하는가?`,`그러니 다음에 메뉴판이나 마트 진열대, 식판 앞에 서면 이렇게 물어볼 만하다. '내가 원하는 게 뭐지?'뿐 아니라, '이 선택은 내가 옳다고 믿는 가치에 대해 무엇을 말해 주지?'`]],
   sum:`다음에 음식을 고를 때 '무엇을 원하나'뿐 아니라 '이 선택이 내가 옳다고 믿는 것에 대해 무엇을 말하나'를 물어보자.`,
   ex:[`the next time S V|다음에 ~할 때`,`@it might be worth asking|물어볼 가치가 있을지도 모른다`,`@not just A but B|A뿐만 아니라 B도`,`@what I think is right|내가 옳다고 생각하는 것 (= belief)`],
   gr:[`the next time S V: 접속사처럼(다음에 ~할 때)`,`it might be worth -ing: ~할 가치가 있을지도 모른다`,`@what I think is right: 관계대명사 what + 삽입절 I think (what is right 사이에 I think가 끼어듦)`]},
  {s:[
   [`The answer might surprise you.`,`그 답은 당신을 놀라게 할지도 모른다.`],
   [`Or it might not.`,`혹은 그렇지 않을지도 모른다.`],
   [`But either way, asking the question is already a start.`,`그러나 어느 쪽이든, 그 질문을 하는 것이 이미 시작이다.`,`하지만 어느 쪽이든, 질문을 던지는 것 자체가 이미 시작이다.`]],
   sum:`답이 놀라울 수도, 아닐 수도 있지만 — 어느 쪽이든 질문하는 것 자체가 이미 시작이다.`,
   ex:[`@But either way|하지만 어느 쪽이든`,`a start|시작`],
   gr:[`it might not (surprise you): 반복 생략`,`asking the question(S) is(V): 동명사 주어 → 단수 동사`]}
 ]}
 ]
}
};

// 피클이 만든 기존 문제 중 '월플라워' · '문법' 부분 (프린트 받으면 다시 정리 예정)
var LEGACY_SOURCES = {
 W:{id:'W', name:'월플라워 (피클 기존 문제)', tag:'대본·기사 프린트는 아직 안 받음 → 받으면 정리 예정'},
 G:{id:'G', name:'문법 (피클 기존 문제)', tag:'가정법 · 분사구문 · 조동사 have p.p. · 관계사'}
};

var CLINIC_ITEMS = [
 '혼합 가정법 시제 함정: If절이 had p.p.여도 주절 끝에 now / today / this year가 있으면 주절은 would + 동사원형! (would not be, would cost)',
 'If 생략 도치: Had it not been for ~(과거완료) vs Were it not for ~(과거). Has my own son(X) → Had my own son(O)!',
 'I wish / as if 시제: 주절 시제보다 한 시제 앞설 때 had p.p.! (last semester → had passed / never been → had visited)',
 '수동 완료분사구문: 주어가 정보를 받는 입장일 땐 Having informed(X) → Having been informed(O)!',
 'with + 명사 + 분사 & 수동분사: 다리는 꼬아지는 대상이므로 legs crossed(O), 말은 사용되는 대상이므로 Used without care(O)!'
];
