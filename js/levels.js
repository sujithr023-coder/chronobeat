import {LEVELS} from "./config.js";
export function levelData(index){return LEVELS[Math.min(index,LEVELS.length-1)]}
