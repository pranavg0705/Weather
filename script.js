document.addEventListener('DOMContentLoaded', ()=> {
    const getcity=document.getElementById('city-input')
    const weatherButton=document.getElementById('get-weather-btn')
    const getweather=document.getElementById('weather-info')
    const cityName=document.getElementById('city-name')
    const gettemp=document.getElementById('temperature')
    const getdescp=document.getElementById('description')
    const err=document.getElementById('error-message')

    const API="af9d3ad3d86ceb6d770220eb18166fc4"
      
    weatherButton.addEventListener('click',async()=> {
        const city=getcity.value.trim()
         if(!city) return;
          

         try {
            const weatherData=await fetchData(city);  
            display(weatherData);
         } catch (error) {
            giveerror()
         } 

    })
    async function fetchData(city) {
        const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API} `
        const response=await fetch(url)
        console.log(response);
        
        if(!response.ok) {
            throw new Error("Not Found");
        }
        const data=await response.json();
        return data;

    }

    function display(data) {
        console.log(data);
        const {name,main,weather} =data
        cityName.textContent= name;
        gettemp.textContent=`Temperature :${main.temp}`
        getdescp.textContent=`Temperature :${weather[0].description}`
         

        getweather.classList.remove('hidden')
        err.classList.add('hidden');



    }

    function giveerror() {
         getweather.classList.add('hidden');
         err.classList.remove('hidden'); 
    }
})