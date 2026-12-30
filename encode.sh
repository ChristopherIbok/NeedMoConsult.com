set -e
mkdir -p out in
B=https://assets.needmoconsult.com
go(){ # id file box preview_start preview_filter
  curl -sSfL "$B/$2" -o in/$1.mp4
  ffprobe -v error -show_entries stream=codec_name,pix_fmt,width,height,r_frame_rate,duration -of csv in/$1.mp4 >> out/info.txt
  ffmpeg -v error -y -i in/$1.mp4 -map 0:v:0 -map 0:a:0? -vf "scale='if(gt(iw,ih),1280,720)':-2,fps=30,format=yuv420p" -c:v libx264 -profile:v high -preset slow -crf 25 -maxrate 1800k -bufsize 3600k -c:a aac -b:a 96k -movflags +faststart out/$1.mp4
  ffmpeg -v error -y -ss $3 -t 7 -i in/$1.mp4 -an -vf "$4,fps=24,format=yuv420p" -c:v libx264 -profile:v main -preset slow -crf 29 -maxrate 450k -bufsize 900k -movflags +faststart out/$1-loop.mp4
  ffmpeg -v error -y -i out/$1-loop.mp4 -frames:v 1 -q:v 4 out/$1-loop.jpg
  ffmpeg -v error -y -i out/$1.mp4 -vf "fps=1/6,scale=200:-2,tile=8x1" -frames:v 1 out/$1-sheet.jpg
}
P="scale=360:-2,crop=360:min(ih\,720)"
go omi Omi-Neklace.mp4 2 "scale=-2:720,crop=360:720"
go birthday HAPPY%20BIRTHDAY%20EUNICE%20THOMAS.mp4 2 "scale=-2:720,crop=360:720"
go june June-in-45sec.mp4 2 "scale=-2:720,crop=360:720"
go may 8Creatives-Month-One.mp4 2 "scale=-2:720,crop=360:720"
go nova Nova%201.mp4 1 "scale=960:-2"
go estate Kafeel-Amed-Reall-Estate-Test-Clip.mp4 1 "scale=720:-2"
