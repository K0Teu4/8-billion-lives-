import type { LifeScenario } from "./types";
export const scenarios: LifeScenario[] = [{
 id:"marta-lisbon", name:"Marta Silva", age:29, occupation:"Hotel front-desk clerk", location:"Lisbon", country:"Portugal", initials:"MS",
 introduction:"Marta has a split shift, a rent payment due tomorrow, and a message she has not answered.",
 context:["Shares a small apartment with a cousin","Works at a family-run hotel near the old town","Sends a little money to her mother each month"],
 startEventId:"commute", initialState:{money:64,energy:78,timePressure:22,trust:50},
 events:[
  {id:"commute",time:"07:18",title:"The bus is already full",narrative:"The morning bus pulls up with its windows fogged. Marta can squeeze in and probably make it on time, or walk to the metro and spend a little more.",detail:"Her shift starts at 08:00. The hotel manager has been strict about lateness this month.",choices:[
   {id:"bus",label:"Squeeze onto the bus",consequence:"She makes it aboard. It is crowded, but the ride is direct.",effects:{energy:-5,timePressure:-8}},
   {id:"metro",label:"Take the metro",consequence:"The metro costs more, but gives her a few quiet minutes and a predictable arrival.",effects:{money:-2,energy:2,timePressure:-12}},
   {id:"walk",label:"Walk the last stretch",consequence:"She saves the fare and arrives warm from the uphill walk.",effects:{energy:-10,money:1,timePressure:8}}
  ]},
  {id:"reception",time:"09:42",title:"A guest needs more than a room key",narrative:"A tired guest says their booking has disappeared. The lobby is filling up, and the phone at reception will not stop ringing.",detail:"Marta can see the reservation in yesterday's email, but the hotel system is slow.",choices:[
   {id:"help",label:"Step aside and help them",consequence:"Marta finds the email and gets the guest checked in. The queue grows, but the guest visibly relaxes.",effects:{energy:-8,trust:8,timePressure:10}},
   {id:"manager",label:"Ask the manager to take over",consequence:"The manager resolves it. Marta keeps the desk moving, though she worries it looked like passing the problem on.",effects:{energy:1,trust:-2,timePressure:-5}},
   {id:"temporary",label:"Offer a temporary room key",consequence:"The guest can leave their bags. Marta promises to fix the booking after the rush.",effects:{energy:-3,trust:3,timePressure:3}}
  ]},
  {id:"lunch",time:"13:16",title:"A short break and a long message",narrative:"Marta sits outside with a sandwich. Her cousin texts: the electricity bill is higher than expected. Her mother sends a voice note.",detail:"There is enough time to answer one properly before she has to go back inside.",choices:[
   {id:"bill",label:"Sort out the bill now",consequence:"They agree to split the extra cost. It is not ideal, but at least there is no surprise later.",effects:{energy:-2,trust:4,timePressure:-4}},
   {id:"mother",label:"Listen to her mother's note",consequence:"Her mother's voice lifts her mood. Marta sends a small promise to call tonight.",effects:{energy:7,money:-4,trust:4}},
   {id:"rest",label:"Put the phone away and rest",consequence:"For fifteen minutes, nobody needs anything from her. The messages can wait.",effects:{energy:10,timePressure:4}}
  ]},
  {id:"evening",time:"19:05",title:"The day is not quite over",narrative:"Marta clocks out. A colleague asks if she can cover two hours tomorrow. Her feet hurt, and tomorrow is already meant to be her day off.",detail:"The extra hours would help with the bill, but she has been tired for weeks.",choices:[
   {id:"accept",label:"Take the extra shift",consequence:"She agrees. The money will help, though her next day off moves further away.",effects:{money:24,energy:-12,timePressure:8}},
   {id:"decline",label:"Protect her day off",consequence:"She says no, politely. The colleague understands. The bill still needs planning.",effects:{energy:8,trust:2}},
   {id:"negotiate",label:"Offer a shorter shift",consequence:"They settle on one hour. It is a compromise, not a perfect solution.",effects:{money:12,energy:-4,trust:4}}
  ]}
 ]
}];