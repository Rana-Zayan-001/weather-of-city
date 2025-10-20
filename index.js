function getwather() {
    const cityInputRef = document.querySelector("#cityname");
    const city = cityInputRef.value;
    const resultDivRef = document.querySelector("#result");
    const res = axios.get(
        `https://p2pclouds.up.railway.app/v1/learn/weather?city=${city}`
    );
    res
        .then((data) => {
            console.log(data.data.current);

            resultDivRef.innerHTML = `
        <div>Temp:${data.data.current.temp_c}</div>
          <div>Wind: ${data.data.current.dewpoint_c}</div> 
          <div>Wind: ${data.data.current.wind_kph}</div>
          <div>dewpoint_f:${data.data.current.dewpoint_f}</div>
        <div>feelike_f:${data.data.current.feelslike_f}</div>
 <div>guest_kph:${data.data.current.guest_k}</div>
  <div>guest_mph:${data.data.current.guest_mph}</div>
 <div>headindex_c:${data.data.current.headindex_c}</div>
 <div>humidity:${data.data.current.humidity}</div>
 <div>is_day:${data.data.current.is_day}</div>
 <div>last_update_epoch:${data.data.current.last_update_epoch}</div>
 <div>pressure_in:${data.data.current.pressure_in}</div>

 <div>pressure_mb:${data.data.current.pressure_mb}</div>
 <div>temp_c:${data.data.current.temp_c}</div>
 <div>temp_f:${data.data.current.temp_c}</div>
 <div>uv:${data.data.current.uv}</div>
 <div>vis_km:${data.data.current.vis_km}</div>
 <div>vis_miles:${data.data.current.vis_miles}</div>
 <div>wind_degree:${data.data.current.wind_degree}</div>
 <div>wind_dir:${data.data.current.wind_dir}</div>
 <div> wind_kph:${data.data.current.wind_kph}</div>
<div>wind_mph:${data.data.current.wind_mph}</div>
<div>windchill_c:${data.data.current.windchill_c}</div>
<div>windchill_f:${data.data.current.windchill_f}</div>
      `;
        })
        .catch((error) => {
            console.log(error);
        });
}