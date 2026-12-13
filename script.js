let i=0, imgArr=new Array();
imgArr[0] = 'https://ccj3115-star.github.io/ncyu1204/mood1.jpg';
imgArr[1] = 'https://ccj3115-star.github.io/ncyu1204/mood2.jpg';
imgArr[2] = 'https://ccj3115-star.github.io/ncyu1204/mood3.jpg';

function showImg(){
  document.getElementById('ico').src = imgArr[i];
  i = (i+1)%3;
}

function show(){
  setInterval(showImg,1000);
  
window.alert('歡迎來到心情氣象局');
window.alert('請選擇您最近的心情~');

}
function showmood(answer) {

  document.getElementById("backBtn").style.display = "block";
  
  document.getElementById('title').innerHTML = '';
  if (answer == "happy") {
    document.getElementById("title").innerHTML = "最近的心情充滿陽光！";
    document.getElementById("moodImg").src = "https://ccj3115-star.github.io/ncyu1204/sunnn.jpg";
    document.getElementById("content").innerHTML = "開心的就像晴朗的天空，記得把這份快樂分享給身邊的人！";

  } else if (answer == "calm") {
    document.getElementById("title").innerHTML = "最近的心情像是涼爽的天氣";
    document.getElementById("moodImg").src = "https://ccj3115-star.github.io/ncyu1204/calm.jpg";
    document.getElementById("content").innerHTML = "享受此刻的平靜！<br>平靜是一種幸福，好好享受現在，感受生活中的小美好!";

  } else if (answer == "content") {
    document.getElementById("title").innerHTML = "最近的心情是烏雲密佈的感覺";
    document.getElementById("moodImg").src = "https://ccj3115-star.github.io/ncyu1204/content.jpg";
    document.getElementById("content").innerHTML = "最近的內心有些混亂，別給自己太大壓力，<br>慢慢來，你不需要一次完成所有事情。";

  } else if (answer == "sad") {
    document.getElementById("title").innerHTML = "最近的心情下起了大雨";
    document.getElementById("moodImg").src = "https://ccj3115-star.github.io/ncyu1204/sad.jpg";
    document.getElementById("content").innerHTML = "天空下起了大雨，就像現在的心情一樣。<br>沒關係，給自己一點時間，雨過總會天晴。";
  }
}
function resetmood(){
  document.getElementById('title').innerHTML = '選擇您的心情';
  document.getElementById('moodImg').src = '';
  document.getElementById('content').innerHTML = '點擊上面按鈕，查看心情介紹!';

  document.getElementById("backBtn").style.display = "none";
}

let moodddd = document.getElementById('logo');
moodddd.addEventListener('mouseover',function(){
                       this.src ='https://ccj3115-star.github.io/ncyu1204/moodddd2.jpg'
                      });
moodddd.addEventListener('mouseout',function(){
                       this.src ='https://ccj3115-star.github.io/ncyu1204/moodddd1.jpg'
                     });

let title = document.getElementById('titlee');
let content = document.getElementById('contentt');
let btn = document.getElementById('btn');
let list = document.getElementById('list');
btn.addEventListener('click',news);
function news(){
  list.innerHTML = list.innerHTML + `
  <div class='news'>
    <h2>${title.value}</h2>
    <p>${content.value}</p><hr>
    </div>
    `;
}