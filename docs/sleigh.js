// Flying uses a clock, never the driver's position. A slow launch and two
// surges over the tunnel roofs keep the sleigh close on a clean run.
// Each additional lap starts at flying speed for both competitors.
export function sleigh(level,boosts,count,length,line){
 const first=(boosts?[85.45,73.90,64.14]:[98.40,84.95,72.05])[level];
 const flying=(boosts?[83.68,72.06,62.18]:[96.37,83.05,70.19])[level];
 const target=first+(count-1)*flying;
 const rival={sleigh:true,bot:{name:'Santa',paint:0xc90925,id:0},s:22,x:0,dist:22,target,lap:1};
 rival.advance=t=>{
  const k=Math.max(0,Math.floor((t-first)/flying)+1);
  const u=k?(t-first)/flying+1-k:t/first;
  const end=line+length*count;
  if(t>=target){
   rival.finish=target;rival.dist=end;
   rival.s=line+34*(1-Math.exp(-(t-target)*.95));return
  }
  const rise=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)};
  const pulse=a=>rise((u-a+.023)/.058)-rise((u-a-.035)/.112);
  const launch=k?0:8*(1-u)-.87*length/first*(1-Math.exp(-t/1.45))*(1-u);
  rival.lap=k+1;
  rival.dist=line+length*(k+u)+launch+12*(pulse(.21)+pulse(.62))+9*Math.sin(Math.PI*u);
  rival.s=rival.dist%length
 };
 return rival
}
