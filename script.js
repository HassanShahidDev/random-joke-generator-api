const btn = document.getElementById('new');
const jtext = document.getElementById('jtext');

async function getJoke(){
  jtext.textContent = 'Loading...';
  try{
    const res = await fetch('https://official-joke-api.appspot.com/random_joke');
    const data = await res.json();
    jtext.textContent = data.setup + ' — ' + data.punchline;
  }catch{
    jtext.textContent = 'Could not fetch joke.';
  }
}

btn.addEventListener('click', getJoke);
getJoke();
