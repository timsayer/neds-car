// Original 24 fps workshop audio edit and fractional action marks from cues.json.
export const cuts={
 "Idle": [
  0,
  21,
  {}
 ],
 "Thunderfall": [
  21,
  71,
  {
   "raise": 0.305,
   "cast": 0.45,
   "crack": 0.593008,
   "return": 0.693008
  }
 ],
 "Cleave": [
  92,
  51,
  {
   "guard": 0.32,
   "cut": 0.46,
   "follow": 0.566
  }
 ],
 "Crosscut": [
  143,
  52,
  {
   "raise": 0.305,
   "cast": 0.45,
   "crack": 0.592982,
   "return": 0.692982
  }
 ],
 "Reversal": [
  195,
  58,
  {
   "raise": 0.305,
   "cast": 0.45,
   "crack": 0.593017,
   "return": 0.693017
  }
 ],
 "Sweep": [
  253,
  45,
  {
   "guard": 0.32,
   "cut": 0.46,
   "follow": 0.566019
  }
 ],
 "Walk": [
  298,
  64,
  {
   "plant": 0.951985
  }
 ],
 "Stomp": [
  362,
  53,
  {
   "lift": 0.388983,
   "plant": 0.598008
  }
 ],
 "Groundbreak": [
  415,
  64,
  {
   "raise": 0.305,
   "cast": 0.45,
   "crack": 0.569,
   "return": 0.693
  }
 ],
 "Uppercut": [
  479,
  49,
  {
   "guard": 0.32,
   "cut": 0.46,
   "follow": 0.566009
  }
 ],
 "Thrust": [
  528,
  45,
  {
   "guard": 0.32,
   "cut": 0.46,
   "follow": 0.56601
  }
 ],
 "Snare": [
  573,
  76,
  {
   "raise": 0.305,
   "cast": 0.45,
   "crack": 0.593007,
   "return": 0.693007
  }
 ],
 "Wingbeat": [
  649,
  52,
  {}
 ],
 "Roar": [
  701,
  90,
  {
   "open": 0.174006,
   "flame": 0.305994,
   "settle": 0.701988,
   "closed": 0.91
  }
 ]
} 
// A single clock for the actors, impact effects and sound. The road never
// waits for a clip, and the fight cannot advance while the player stops.
export const beats=[
 ['Idle',0,.088],['Walk',.088,.201],['Roar',.201,.299],
 ['Thunderfall',.299,.423],['Cleave',.423,.512],
 ['Groundbreak',.512,.613],['Snare',.613,.741],['Wingbeat',.741,.845]
]
export function duel(u){
 const beat=beats.find(b=>u>=b[1]&&u<b[2])
 if(!beat)return null
 const [name,a,b]=beat,[from,frames,marks]=cuts[name]
 return {name,fraction:(u-a)/(b-a),from:from/24,duration:frames/24,span:b-a,marks}
}
export function moment(action,mark){
 const [,a,b]=beats.find(b=>b[0]===action)
 return a+(b-a)*cuts[action][2][mark]
}
