// Wire format shared by the renderer and the authoritative race clock.
export const journeyVersion=1,journeySeats=10;
export const ringsServerVersion=22,londonServerVersion=23;
export const fields='dist s x side speed steer yaw lap spin boost grit hit oil throttle slide bounce jolt shock air vy landing charge fall shield webMask fuel checkpoint railHit bullId bullKick spinDir'.split(' ');
export const alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
export const validCode=s=>typeof s==='string'&&s.length===6&&(/^[0-9]{6}$/.test(s)||[...s].every(c=>alphabet.includes(c)));
export const difficulty=['Beginner','Intermediate','Advanced'];
export const course=(night,level)=>(night?'Halloween':'Sunny')+' · '+difficulty[level];
