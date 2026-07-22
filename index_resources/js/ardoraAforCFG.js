//Creado con Ardora - www.webardora.net
//bajo licencia Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)
//para otros usos contacte con el autor
var timeAct=120; timeIni=120; timeBon=10;
var successes=0; successesMax=5; attempts=0; attemptsMax=2;
var score=0; scoreMax=100; scoreInc=20; scoreDec=10;
var typeGame=0;
var tiTime=true;
var tiTimeType=0;
var tiButtonTime=true;
var textButtonTime="Comenzar";
var tiSuccesses=true;
var tiAttempts=false;
var tiScore=true;
var startTime;
var colorBack="#FFFFFF"; colorButton="#0592FA"; colorText="#000000"; colorSele="#03A5FC";
var goURLNext=false; goURLRepeat=false;tiAval=false;
var scoOk=1; scoWrong=0; scoOkDo=0; scoWrongDo=0; scoMessage=""; scoPtos=100;
var fMenssage="Verdana, Geneva, sans-serif";
var fActi="Verdana, Geneva, sans-serif";
var fEnun="'Arial Black', Gadget, sans-serif";
var timeOnMessage=3; messageOk="Muy buen trabajo"; messageTime="Se acabó el tiempo"; messageError="Inténtalo otra vez"; messageErrorG="Inténtalo otra vez"; messageAttempts=""; isShowMessage=false;
var urlOk=""; urlTime=""; urlError=""; urlAttempts="";
var goURLOk="_blank"; goURLTime="_blank"; goURLAttempts="_blank"; goURLError="_blank"; 
borderOk="#008000"; borderTime="#FF0000";borderError="#FF0000"; borderAttempts="#FF0000";
var wordsGame="aW5kZXg="; wordsStr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
function giveZindex(typeElement){var valueZindex=0; capas=document.getElementsByTagName(typeElement);
for (i=0;i<capas.length;i++){if (parseInt($(capas[i]).css("z-index"),10)>valueZindex){valueZindex=parseInt($(capas[i]).css("z-index"),10);}}return valueZindex;}
var words=["Q09TRU5P","U0VOTw==","VEFOR0VOVEU=","VFJJw4FOR1VMT1M=","SElQT1RFTlVTQQ==","","","","",""];imaW=["0_Coseno.jpg","0_Seno.jpg","0_Tangete.jpg","0_images.png","0_images.jpg","","","","",""];queW=["Relaciona el cateto adyacente con la hipotenusa.","Relaciona el cateto opuesto con la hipotenusa.","Se obtiene al dividir el cateto opuesto entre el adyacente.","Las funciones trigonométricas se estudian principalmente en este tipo de figura cuando es rectángulo.","Siempre está frente al ángulo recto.","","","","",""];var wordsL=[6,4,8,10,10,"","","","",""];var altW=["","","","","","","","","",""];
var auW=["","","","","","","","","",""];
var fillLetter="ABCDEFGHIJKLMNÑOPQRSTUVWXYZÁÉÍÓÚÜ "; wordsG=[];var wordsGL=[]; indexG=0; actMaxWidth=550; indexWord=0; totalWord=0;
var alterW=[];var imageW=[];questionW=[];audioW=[];profG=0; dirMedia="index_resources/media/"; textBNext="Siguiente";
