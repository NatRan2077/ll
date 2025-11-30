// simulationLogic.js
// Перенос логики из DialogTimeLab1.cs и QueueingSystemSimulator.cs

const getRandomInt = (min, max) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  };
  
  export const parseNodeTimes = (rawNodeTimes) => {
    return rawNodeTimes.map((val) => {
      const strVal = val.toString().replace(/\s/g, "");
      if (strVal.includes(",")) {
        const parts = strVal.split(",");
        if (parts.length === 2) {
          const min = parseInt(parts[0]) || 0;
          const max = parseInt(parts[1]) || 0;
          return getRandomInt(Math.min(min, max), Math.max(min, max));
        }
      }
      return parseInt(strVal) || 0;
    });
  };
  
  const expRandom = (lambda) => {
    let u;
    do {
      u = Math.random();
    } while (u === 0.0 || u === 1.0);
    return -Math.log(u) / lambda;
  };
  
  class TimeOfScript {
    constructor() {
      this.totalTime = 0;
      this.countSelect = 0;
    }
    getAvg() {
      if (this.countSelect === 0) return 0;
      return this.totalTime / this.countSelect; 
    }
  }
  
  export const calcCompleteTimes = (scripts, scriptChances, nodeTimes, errorChance, n = 1) => {
    const resTimes = [];
    const timeOfScripts = scripts.map(() => new TimeOfScript());
  
    for (let i = 0; i < n; i++) {
      const randomNum = getRandomInt(1, 100);
      let scriptIndex = 0;
      let currentChance = 0;
      let scriptChancePrev = 0; 
      let time = 0;
      let posInScript = 0;
  
      // Выбор сценария
      for (let j = 0; j < scripts.length; j++) {
        currentChance += scriptChances[j];
        if (scriptChancePrev < randomNum && randomNum <= currentChance) {
          scriptIndex = j;
          timeOfScripts[scriptIndex].countSelect += 1;
          break;
        }
        scriptChancePrev += scriptChances[j];
      }
  
      const currentScript = scripts[scriptIndex];
  
      // Проход по узлам сценария
      while (posInScript < currentScript.length) {
        const nodeIndex = currentScript[posInScript];
        
        time += nodeTimes[nodeIndex] || 0;
        
        if (errorChance > getRandomInt(1, 100)) {
          continue; // Ошибка, повторяем узел
        }
        posInScript++;
      }
  
      timeOfScripts[scriptIndex].totalTime += time;
      resTimes.push(time);
    }
  
    return { resTimes, timeOfScripts };
  };
  
  export const simulateQueueingSystem = (
    scripts, scriptChances, nodeTimesRaw, errorChance,
    scriptsRepair, scriptChancesRepair, nodeTimesRepairRaw, errorChanceRepair,
    lambda1, lambda2, P1, P2, nCycles
  ) => {
    
    let totalDowntime = 0;
    let totalRepairTime = 0;
    let operatingTime = 0;
  
    const getProcessingTime = (s, sChances, nTimes, err) => {
      const { resTimes } = calcCompleteTimes(s, sChances, nTimes, err, 1);
      return resTimes[0];
    };
  
    for (let i = 0; i < nCycles; i++) {
      const TFailure = expRandom(lambda2);
      let lastCompletion = 0.0;
      const downtimes = [];
      let nextArrival = expRandom(lambda1);
  
      while (nextArrival < TFailure) {
        const arrivalTime = nextArrival;
        const startTime = Math.max(arrivalTime, lastCompletion);
  
        if (startTime >= TFailure) break;
  
        const fullServiceTime = getProcessingTime(scripts, scriptChances, nodeTimesRaw, errorChance);
        const plannedEnd = startTime + fullServiceTime;
  
        if (plannedEnd <= TFailure) {
          downtimes.push(plannedEnd - arrivalTime);
          lastCompletion = plannedEnd;
        } else {
          const waitingTime = startTime - arrivalTime;
          const processedTime = TFailure - startTime;
          downtimes.push(waitingTime + processedTime);
          break;
        }
        nextArrival += expRandom(lambda1);
      }
  
      const cycleDowntime = downtimes.reduce((a, b) => a + b, 0);
      totalDowntime += cycleDowntime;
  
      const repairTime = getProcessingTime(scriptsRepair, scriptChancesRepair, nodeTimesRepairRaw, errorChanceRepair);
      totalRepairTime += repairTime;
      
      operatingTime += repairTime + TFailure;
    }
  
    return (P1 * totalDowntime + P2 * totalRepairTime) / operatingTime;
  };