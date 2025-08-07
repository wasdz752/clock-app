function getTime() {
  let greet = "";
  let period = "";
  const currentTime = new Date();

  let hours = currentTime.getHours();
  let minutes = currentTime.getMinutes();

  if (hours < 3) {
    greet = "afternoon";  
    period = "PM";
  } else if (hours >= 3 && hours < 16) {
    greet = "morning";
    period = "AM";
  } else {
    greet = "afternoon";
    period = "PM";
  }

  const displayHours = hours % 12 === 0 ? 12 : hours % 12;
  const displayMinutes = minutes < 10 ? `0${minutes}` : minutes;

  const time = `${displayHours}:${displayMinutes}`;

  return [greet, period, time];
}

export default getTime;
