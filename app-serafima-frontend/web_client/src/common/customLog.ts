const styleDebug =
  'color: white; background-color: blue; border-radius: 5px; padding: 0.5rem';

export const customConsoleLog = (dataToLog: string | object) => {
  if (typeof dataToLog === 'object') {
    dataToLog = JSON.stringify(dataToLog);
  }
  return console.log(`%c ${dataToLog}`, styleDebug);
};
