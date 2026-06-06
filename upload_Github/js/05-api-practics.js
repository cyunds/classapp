// 顯示時間
const displayTime = document.querySelector("#displayTime")
// 顯示最低溫~最高溫
const temperature = document.querySelector("#temperature")
// 顯示氣象資訊
const weatherInfo = document.querySelector("#weatherInfo")
// 取得城市按鈕
const btnCity = document.querySelectorAll(".btn-city")
// 顯示目前選到的城市
const showcity = document.querySelector("#showcity")
// 整個body元素，用來改變背景圖片
const body = document.querySelector("body")
// 計時器
setInterval(() => {
    timerReflash()
}, 1000);

// 每秒更新一次時間
function timerReflash() {
    let dateTime = new Date()
    displayTime.textContent = dateTime.toLocaleString() //直接將時間轉成字串

}
//取得時間的各種方式
//const getTime = {}
// getTime.year = dateTime.getFullYear()
// getMonth() 回傳是「從 0 開始算」的月份數字，所以要加 1 才會是我們平常認知的月份數字
// getTime.month = dateTime.getMonth()+1
// getTime.date = dateTime.getDate()
// getTime.hour = dateTime.getHours()
// getTime.minute = dateTime.getMinutes()
// getTime.second = dateTime.getSeconds()
// API授權碼，請自行申請後替換


const Authorization = 'CWA-6B14FB11-206E-4194-A4C9-F919FED7790F'
// API網址，記得替換授權碼
const api = `https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-C0032-001?Authorization=${Authorization}`
// 儲存API資料的變數
let weatherData = {}
// 使用async/await語法來處理 "非同步" 的API請求
const handleAsync = async (city) => {
    try {
        // 取得中央氣象署資料，並保存各城市天氣陣列
        const res = await axios.get(api)//get()裡放路徑，這邊是已經轉成變數(第38行)
        console.log(res.data);
        weatherData = res.data.records.location;
        document.getElementById('loading').style.display='none';
        displayWeather(city);//注意"字"要一模一樣，如果已經有定義變數，就不用引號了

    } catch (error) {
        // API 請求失敗或資料格式錯誤時會進入這裡
        console.error(error);
    }
}
// 每個城市按鈕點擊後，依按鈕文字更新天氣內容
btnCity.forEach(element => {
    element.addEventListener("click", (e) => {
        displayWeather(e.target.textContent);//直接去找匹配的資料
    })
})
// 根據選擇的城市顯示天氣資訊和背景圖片
function displayWeather(city) {
    body.style.backgroundImage = `url(./img/${city}.jpg)`;//body要先定義(第12行)
    // 顯示目前選到的城市
    weatherData.forEach(element => {
        //如果陣列中的城市名稱和選到的城市名稱相同，就顯示該城市的天氣資訊
        if (element.locationName === city) {
            weatherInfo.textContent = element.weatherElement[0].time[0].parameter.parameterName;//[0]在某某裡面的第0層
            const minT = element.weatherElement[2].time[0].parameter.parameterName;
            const maxT = element.weatherElement[4].time[0].parameter.parameterName;
            temperature.textContent = `${minT}°C~${maxT}°C`
        }

    })

    // 根據選到的城市改變背景圖片

    // 從weatherData中找到對應城市的天氣資訊，並顯示在畫面上
    weatherData.forEach(element => {

    });
}
// 初次載入時先顯示預設城市
handleAsync("臺北市")

// 一開始先顯示初始時間資訊
timerReflash()
